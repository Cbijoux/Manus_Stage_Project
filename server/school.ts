import { createHash, randomBytes, randomUUID } from "node:crypto";
import { and, asc, desc, eq, gte, inArray } from "drizzle-orm";
import { TRPCError } from "@trpc/server";
import {
  attendance,
  admissionApplications,
  admissionAssessmentSettings,
  departments,
  grades,
  parentFeedback,
  payments,
  schoolGallery,
  schoolClasses,
  schoolStaff,
  studentAnnualOutcomes,
  students,
  teacherAssignments,
} from "../drizzle/schema";
import { subjectsForClassName } from "../shared/grades";
import {
  emailVerificationSurvivesChange,
  exactEmailMatch,
  isPublicGalleryPhoto,
  normalizeSchoolEmail,
  resolvePortalRole,
  summarizeClass,
} from "./schoolAccess";
import { getDb } from "./db";
import { sanitizeSchoolImage, type SchoolImageMime } from "./galleryImage";
import { getAdmissionAssessmentDurationMinutes, getPublicAdmissionAssessmentScore, isAdmissionAssessmentSubmissionWithinGrace, requiresAdmissionAssessment } from "./schoolValidation";
import {
  getAdmissionAssessmentQuestions,
  getAdmissionAssessmentWrittenMaximum,
  getPublicAssessmentQuestions,
  scoreAdmissionAssessment,
} from "./admissionAssessmentBank";
import { storageGetSignedUrl, storagePut } from "./storage";
import {
  ADMISSION_ASSESSMENT_CLASSES,
  ADMISSION_ASSESSMENT_SUBJECTS,
  admissionAssessmentQuestionBank,
  getAdmissionAssessmentGradeBand,
  getAdmissionAssessmentQuestionPool,
  getAdmissionAssessmentQuestionsByIds,
  getDefaultAdmissionAssessmentQuestionIds,
  parseAdmissionAssessmentQuestionIds,
  scoreAdmissionMCQAssessment,
} from "./admissionAssessmentQuestionBank";

async function requireDb() {
  const db = await getDb();
  if (!db)
    throw new TRPCError({
      code: "INTERNAL_SERVER_ERROR",
      message: "Database is not available",
    });
  return db;
}

function getAttemptQuestions(grade: string, durationMinutes: number, serializedIds: string | null) {
  if (!serializedIds) return getAdmissionAssessmentQuestions(grade, durationMinutes);
  let ids: string[];
  try {
    ids = parseAdmissionAssessmentQuestionIds(serializedIds);
    return getAdmissionAssessmentQuestionsByIds(ids, grade).map(question => ({
      id: question.id,
      subject: question.subject,
      language: question.language,
      type: "mcq" as const,
      prompt: question.prompt,
      choices: question.choices,
      correctIndex: question.correctIndex,
      answerGuide: question.explanation,
      rubric: "1 point for the correct option; 0 otherwise.",
    }));
  } catch {
    throw new TRPCError({ code: "INTERNAL_SERVER_ERROR", message: "Saved admission assessment questions are invalid" });
  }
}

function getPublicAttemptQuestions(grade: string, durationMinutes: number, serializedIds: string | null) {
  if (!serializedIds) return getPublicAssessmentQuestions(grade, durationMinutes);
  return getAttemptQuestions(grade, durationMinutes, serializedIds).map(question => ({
    id: question.id,
    subject: question.subject,
    language: question.language,
    type: "mcq" as const,
    prompt: question.prompt,
    choices: question.choices,
  }));
}

export async function getAdmissionAssessmentQuestionSettingsForAdmin() {
  const db = await requireDb();
  const rows = await db.select().from(admissionAssessmentSettings);
  const saved = new Map(rows.map(row => [row.grade, row]));
  return {
    subjects: ADMISSION_ASSESSMENT_SUBJECTS,
    grades: ADMISSION_ASSESSMENT_CLASSES.map(grade => {
      const row = saved.get(grade);
      let questionIds: string[];
      try {
        questionIds = row ? parseAdmissionAssessmentQuestionIds(row.questionIds) : getDefaultAdmissionAssessmentQuestionIds(grade);
        getAdmissionAssessmentQuestionsByIds(questionIds, grade);
      } catch {
        questionIds = getDefaultAdmissionAssessmentQuestionIds(grade);
      }
      return {
        grade,
        questionIds,
        durationMinutes: row?.durationMinutes ?? getAdmissionAssessmentDurationMinutes(grade),
        updatedAt: row?.updatedAt ?? null,
        updatedByEmail: row?.updatedByEmail ?? null,
      };
    }),
    questions: admissionAssessmentQuestionBank,
  };
}

export async function saveAdmissionAssessmentQuestionSettings(input: {
  grade: string;
  questionIds: string[];
  durationMinutes: number;
}, adminEmail: string) {
  const email = normalizeSchoolEmail(adminEmail);
  if (!email) throw new TRPCError({ code: "FORBIDDEN", message: "A verified school administrator is required" });
  try {
    getAdmissionAssessmentGradeBand(input.grade);
    if (!Number.isInteger(input.durationMinutes) || input.durationMinutes < 1 || input.durationMinutes > 240)
      throw new Error("Invalid duration");
    getAdmissionAssessmentQuestionsByIds(input.questionIds, input.grade);
  } catch {
    throw new TRPCError({ code: "BAD_REQUEST", message: "Select valid questions for this class and a duration from 1 to 240 minutes" });
  }
  const db = await requireDb();
  await db.insert(admissionAssessmentSettings).values({
    grade: input.grade,
    questionIds: JSON.stringify(input.questionIds),
    durationMinutes: input.durationMinutes,
    updatedByEmail: email,
  }).onDuplicateKeyUpdate({
    set: {
      questionIds: JSON.stringify(input.questionIds),
      durationMinutes: input.durationMinutes,
      updatedByEmail: email,
      updatedAt: new Date(),
    },
  });
  return { grade: input.grade, questionCount: input.questionIds.length, durationMinutes: input.durationMinutes };
}

async function requireStudent(studentId: string) {
  const db = await requireDb();
  const [student] = await db
    .select({ id: students.id })
    .from(students)
    .where(eq(students.id, studentId))
    .limit(1);
  if (!student)
    throw new TRPCError({ code: "NOT_FOUND", message: "Student not found" });
}

async function requireDepartment(departmentId: string) {
  const db = await requireDb();
  const [department] = await db
    .select({ id: departments.id })
    .from(departments)
    .where(eq(departments.id, departmentId))
    .limit(1);
  if (!department)
    throw new TRPCError({ code: "NOT_FOUND", message: "Department not found" });
}

async function requireClass(classId: string) {
  const db = await requireDb();
  const [schoolClass] = await db
    .select({ id: schoolClasses.id, departmentId: schoolClasses.departmentId })
    .from(schoolClasses)
    .where(eq(schoolClasses.id, classId))
    .limit(1);
  if (!schoolClass)
    throw new TRPCError({ code: "NOT_FOUND", message: "Class not found" });
  return schoolClass;
}

export async function getAdminData() {
  const db = await requireDb();
  const [
    studentRows,
    classRows,
    departmentRows,
    attendanceRows,
    gradeRows,
    paymentRows,
    staffRows,
    assignmentRows,
    outcomeRows,
  ] = await Promise.all([
    db.select().from(students),
    db.select().from(schoolClasses),
    db.select().from(departments),
    db.select().from(attendance),
    db.select().from(grades),
    db.select().from(payments),
    db.select().from(schoolStaff),
    db.select().from(teacherAssignments),
    db.select().from(studentAnnualOutcomes),
  ]);
  return {
    students: studentRows.map(row => ({
      ...row,
      email: row.email ?? "",
      guardianEmail: row.guardianEmail ?? "",
    })),
    classes: classRows,
    departments: departmentRows,
    attendance: attendanceRows,
    grades: gradeRows,
    payments: paymentRows,
    staff: staffRows,
    teacherAssignments: assignmentRows,
    annualOutcomes: outcomeRows,
  };
}

export async function getPublicGallery() {
  const db = await requireDb();
  const rows = await db
    .select()
    .from(schoolGallery)
    .where(
      and(
        eq(schoolGallery.status, "approved"),
        eq(schoolGallery.consentConfirmed, true)
      )
    )
    .orderBy(desc(schoolGallery.createdAt))
    .limit(60);
  return Promise.all(
    rows.filter(isPublicGalleryPhoto).map(async row => ({
      id: row.id,
      title: row.title,
      caption: row.caption,
      createdAt: row.createdAt,
      imageUrl: await storageGetSignedUrl(row.imageKey),
    }))
  );
}

export async function getAdminGallery() {
  const db = await requireDb();
  const rows = await db
    .select()
    .from(schoolGallery)
    .orderBy(desc(schoolGallery.createdAt))
    .limit(100);
  return Promise.all(
    rows.map(async row => ({
      id: row.id,
      title: row.title,
      caption: row.caption,
      status: row.status,
      consentConfirmed: row.consentConfirmed,
      consentConfirmedByEmail: row.consentConfirmedByEmail,
      consentConfirmedAt: row.consentConfirmedAt,
      approvedByEmail: row.approvedByEmail,
      approvedAt: row.approvedAt,
      createdAt: row.createdAt,
      imageUrl: await storageGetSignedUrl(row.imageKey),
    }))
  );
}

export async function uploadGalleryPhoto(input: {
  title: string;
  caption: string;
  imageBase64: string;
  mimeType: SchoolImageMime;
  consentConfirmed: true;
  adminEmail: string;
}) {
  const email = normalizeSchoolEmail(input.adminEmail);
  if (!email) throw new TRPCError({ code: "FORBIDDEN", message: "A verified school administrator is required" });
  if (!/^(?:[A-Za-z0-9+/]{4})*(?:[A-Za-z0-9+/]{2}==|[A-Za-z0-9+/]{3}=)?$/.test(input.imageBase64)) {
    throw new TRPCError({ code: "BAD_REQUEST", message: "The image data is invalid" });
  }
  const raw = Buffer.from(input.imageBase64, "base64");
  let sanitized: ReturnType<typeof sanitizeSchoolImage>;
  try {
    sanitized = sanitizeSchoolImage(raw, input.mimeType);
  } catch {
    throw new TRPCError({
      code: "BAD_REQUEST",
      message: "Use a valid PNG, JPEG, or WebP image no larger than 3 MiB.",
    });
  }
  let uploaded: { key: string; url: string };
  try {
    uploaded = await storagePut(
      `school-gallery/${randomUUID()}.${sanitized.extension}`,
      sanitized.bytes,
      sanitized.mimeType
    );
  } catch {
    throw new TRPCError({
      code: "INTERNAL_SERVER_ERROR",
      message: "The school gallery upload is unavailable right now.",
    });
  }
  const db = await requireDb();
  const id = randomUUID();
  await db.insert(schoolGallery).values({
    id,
    title: input.title.trim(),
    caption: input.caption.trim(),
    imageKey: uploaded.key,
    consentConfirmed: true,
    consentConfirmedByEmail: email,
    status: "pending",
  });
  return { id, status: "pending" as const };
}

export async function setGalleryStatus(
  id: string,
  status: "approved" | "hidden" | "pending",
  adminEmail: string
) {
  const db = await requireDb();
  const [item] = await db
    .select({ id: schoolGallery.id, consentConfirmed: schoolGallery.consentConfirmed })
    .from(schoolGallery)
    .where(eq(schoolGallery.id, id))
    .limit(1);
  if (!item) throw new TRPCError({ code: "NOT_FOUND", message: "Gallery item not found" });
  if (status === "approved" && !item.consentConfirmed) {
    throw new TRPCError({ code: "FORBIDDEN", message: "Confirmed consent is required before approval" });
  }
  const email = normalizeSchoolEmail(adminEmail);
  if (!email) throw new TRPCError({ code: "FORBIDDEN", message: "A verified school administrator is required" });
  await db
    .update(schoolGallery)
    .set({
      status,
      approvedByEmail: status === "approved" ? email : null,
      approvedAt: status === "approved" ? new Date() : null,
    })
    .where(eq(schoolGallery.id, id));
  return { id, status };
}

async function requireVerifiedParent(email: string) {
  const db = await requireDb();
  const [possibleChildren, possibleStudents] = await Promise.all([
    db
      .select({ guardianEmail: students.guardianEmail })
      .from(students)
      .where(
        and(
          eq(students.guardianEmail, email),
          eq(students.guardianEmailVerified, true)
        )
      ),
    db
      .select({ email: students.email })
      .from(students)
      .where(and(eq(students.email, email), eq(students.studentEmailVerified, true))),
  ]);
  const children = possibleChildren.filter(
    row => exactEmailMatch(email, row.guardianEmail)
  );
  const linkedStudents = possibleStudents.filter(row => exactEmailMatch(email, row.email));
  if (resolvePortalRole(children.length, linkedStudents.length) !== "parent") {
    throw new TRPCError({
      code: "FORBIDDEN",
      message: "Verified parent access linked to a school record is required",
    });
  }
  return db;
}

export async function submitParentFeedback(
  authenticatedEmail: string | null | undefined,
  body: string
) {
  const email = normalizeSchoolEmail(authenticatedEmail);
  if (!email) throw new TRPCError({ code: "FORBIDDEN", message: "A linked parent account is required" });
  const db = await requireVerifiedParent(email);
  const now = new Date();
  const since = new Date(now.getTime() - 24 * 60 * 60 * 1000);
  await db.transaction(async tx => {
    // Serialize concurrent requests from this parent through their verified student row(s).
    const possibleChildren = await tx
      .select({ id: students.id, guardianEmail: students.guardianEmail })
      .from(students)
      .where(
        and(
          eq(students.guardianEmail, email),
          eq(students.guardianEmailVerified, true)
        )
      )
      .orderBy(asc(students.id))
      .for("update");
    const childCount = possibleChildren.filter(row => exactEmailMatch(email, row.guardianEmail)).length;
    const possibleStudentRecords = await tx
      .select({ id: students.id, email: students.email })
      .from(students)
      .where(
        and(
          eq(students.email, email),
          eq(students.studentEmailVerified, true)
        )
      )
      .orderBy(asc(students.id))
      .for("update");
    const studentCount = possibleStudentRecords.filter(row => exactEmailMatch(email, row.email)).length;
    if (resolvePortalRole(childCount, studentCount) !== "parent") {
      throw new TRPCError({ code: "FORBIDDEN", message: "Verified parent access linked to a school record is required" });
    }

    const recent = await tx
      .select({ id: parentFeedback.id })
      .from(parentFeedback)
      .where(and(eq(parentFeedback.parentEmail, email), gte(parentFeedback.createdAt, since)))
      .limit(3);
    if (recent.length >= 3) {
      throw new TRPCError({ code: "TOO_MANY_REQUESTS", message: "The daily feedback limit has been reached" });
    }
    await tx.insert(parentFeedback).values({
      id: randomUUID(),
      parentEmail: email,
      body: body.trim(),
      status: "submitted",
      createdAt: now,
    });
  });
  return { submitted: true as const };
}

export async function getParentFeedbackForAdmin() {
  const db = await requireDb();
  return db
    .select()
    .from(parentFeedback)
    .orderBy(desc(parentFeedback.createdAt))
    .limit(200);
}

export async function markParentFeedbackReviewed(id: string, adminEmail: string) {
  const db = await requireDb();
  const email = normalizeSchoolEmail(adminEmail);
  if (!email) throw new TRPCError({ code: "FORBIDDEN", message: "A verified school administrator is required" });
  const result = await db
    .update(parentFeedback)
    .set({ status: "reviewed", reviewedByEmail: email, reviewedAt: new Date() })
    .where(eq(parentFeedback.id, id));
  if (result[0].affectedRows === 0) {
    throw new TRPCError({ code: "NOT_FOUND", message: "Feedback not found" });
  }
  return { id, status: "reviewed" as const };
}

export async function submitAdmissionApplication(application: {
  studentName: string;
  requestedClass: string;
  guardianName: string;
  guardianEmail: string;
  guardianPhone: string;
  privacyAcknowledged: true;
}) {
  const email = normalizeSchoolEmail(application.guardianEmail);
  if (!email)
    throw new TRPCError({ code: "BAD_REQUEST", message: "A valid guardian email is required" });
  const db = await requireDb();
  const now = new Date();
  const assessmentRequired = requiresAdmissionAssessment(application.requestedClass);
  const assessmentToken = assessmentRequired ? randomBytes(32).toString("base64url") : null;
  const assessmentTokenHash = assessmentToken
    ? createHash("sha256").update(assessmentToken).digest("hex")
    : null;
  const since = new Date(now.getTime() - 24 * 60 * 60 * 1000);
  await db.transaction(async tx => {
    const recent = await tx
      .select({ id: admissionApplications.id })
      .from(admissionApplications)
      .where(
        and(
          eq(admissionApplications.guardianEmail, email),
          gte(admissionApplications.createdAt, since)
        )
      )
      .orderBy(asc(admissionApplications.createdAt))
      .limit(3)
      .for("update");
    if (recent.length >= 3)
      throw new TRPCError({
        code: "TOO_MANY_REQUESTS",
        message: "The daily admission application limit has been reached",
      });

    await tx.insert(admissionApplications).values({
      id: randomUUID(),
      studentName: application.studentName.trim(),
      requestedClass: application.requestedClass,
      guardianName: application.guardianName.trim(),
      guardianEmail: email,
      guardianPhone: application.guardianPhone.trim(),
      privacyAcknowledgedAt: now,
      status: "pending",
      createdAt: now,
      assessmentTokenHash,
    });
  });
  return assessmentToken
    ? { submitted: true as const, testToken: assessmentToken }
    : { submitted: true as const };
}

export async function getAdmissionApplicationsForAdmin() {
  const db = await requireDb();
  const applications = await db
    .select({
      id: admissionApplications.id,
      studentName: admissionApplications.studentName,
      requestedClass: admissionApplications.requestedClass,
      guardianName: admissionApplications.guardianName,
      guardianEmail: admissionApplications.guardianEmail,
      guardianPhone: admissionApplications.guardianPhone,
      privacyAcknowledgedAt: admissionApplications.privacyAcknowledgedAt,
      status: admissionApplications.status,
      createdAt: admissionApplications.createdAt,
      reviewedByEmail: admissionApplications.reviewedByEmail,
      reviewedAt: admissionApplications.reviewedAt,
      assessmentStartedAt: admissionApplications.assessmentStartedAt,
      assessmentExpiresAt: admissionApplications.assessmentExpiresAt,
      assessmentQuestionIds: admissionApplications.assessmentQuestionIds,
      assessmentSubmittedAt: admissionApplications.assessmentSubmittedAt,
      assessmentAutoScore: admissionApplications.assessmentAutoScore,
      assessmentWrittenScore: admissionApplications.assessmentWrittenScore,
      assessmentScore: admissionApplications.assessmentScore,
      assessmentReviewedByEmail: admissionApplications.assessmentReviewedByEmail,
      assessmentReviewedAt: admissionApplications.assessmentReviewedAt,
    })
    .from(admissionApplications)
    .orderBy(desc(admissionApplications.createdAt))
    .limit(300);
  return applications.map(application => {
    const durationMinutes = getAttemptDurationMinutes(
      application.requestedClass,
      application.assessmentStartedAt,
      application.assessmentExpiresAt,
    );
    const questions = requiresAdmissionAssessment(application.requestedClass)
      ? getAttemptQuestions(application.requestedClass, durationMinutes, application.assessmentQuestionIds)
      : [];
    return {
      ...application,
      assessmentAutoMaximum: questions.filter(question => question.type === "mcq").length,
    };
  });
}

export async function setAdmissionApplicationStatus(
  id: string,
  status: "pending" | "approved" | "rejected",
  adminEmail: string
) {
  const db = await requireDb();
  const email = normalizeSchoolEmail(adminEmail);
  if (!email)
    throw new TRPCError({ code: "FORBIDDEN", message: "A verified school administrator is required" });
  const now = new Date();
  const result = await db
    .update(admissionApplications)
    .set({
      status,
      reviewedByEmail: status === "pending" ? null : email,
      reviewedAt: status === "pending" ? null : now,
    })
    .where(eq(admissionApplications.id, id));
  if (result[0].affectedRows === 0)
    throw new TRPCError({ code: "NOT_FOUND", message: "Admission application not found" });
  return { id, status };
}

export async function getAdmissionAssessmentForAdmin(id: string) {
  const db = await requireDb();
  const [row] = await db
    .select({
      id: admissionApplications.id,
      requestedClass: admissionApplications.requestedClass,
      assessmentAnswers: admissionApplications.assessmentAnswers,
      assessmentAutoScore: admissionApplications.assessmentAutoScore,
      assessmentWrittenScore: admissionApplications.assessmentWrittenScore,
      assessmentScore: admissionApplications.assessmentScore,
      assessmentStartedAt: admissionApplications.assessmentStartedAt,
      assessmentExpiresAt: admissionApplications.assessmentExpiresAt,
      assessmentQuestionIds: admissionApplications.assessmentQuestionIds,
      assessmentSubmittedAt: admissionApplications.assessmentSubmittedAt,
      assessmentReviewedByEmail: admissionApplications.assessmentReviewedByEmail,
      assessmentReviewedAt: admissionApplications.assessmentReviewedAt,
    })
    .from(admissionApplications)
    .where(eq(admissionApplications.id, id))
    .limit(1);
  if (!row) throw new TRPCError({ code: "NOT_FOUND", message: "Admission application not found" });
  if (!row.assessmentSubmittedAt || !row.assessmentAnswers)
    throw new TRPCError({ code: "PRECONDITION_FAILED", message: "The assessment has not been submitted" });

  let answers: Array<{ questionId: string; value: number | string }>;
  try {
    answers = JSON.parse(row.assessmentAnswers);
  } catch {
    throw new TRPCError({ code: "INTERNAL_SERVER_ERROR", message: "Assessment responses could not be read" });
  }
  const answerById = new Map(answers.map(answer => [answer.questionId, answer.value]));
  const durationMinutes = getAttemptDurationMinutes(
    row.requestedClass,
    row.assessmentStartedAt,
    row.assessmentExpiresAt,
  );
  const questions = getAttemptQuestions(row.requestedClass, durationMinutes, row.assessmentQuestionIds);
  return {
    id: row.id,
    grade: row.requestedClass,
    submittedAt: row.assessmentSubmittedAt,
    autoScore: row.assessmentAutoScore,
    writtenScore: row.assessmentWrittenScore,
    score: row.assessmentScore,
    reviewedByEmail: row.assessmentReviewedByEmail,
    reviewedAt: row.assessmentReviewedAt,
    autoMaximum: questions.filter(question => question.type === "mcq").length,
    writtenMaximum: row.assessmentQuestionIds ? 0 : getAdmissionAssessmentWrittenMaximum(row.requestedClass, durationMinutes),
    questions: questions.map(question => ({
      ...question,
      answer: answerById.get(question.id) ?? "",
    })),
  };
}

export async function setAdmissionAssessmentWrittenScore(
  id: string,
  writtenScore: number,
  adminEmail: string
) {
  const db = await requireDb();
  const email = normalizeSchoolEmail(adminEmail);
  if (!email)
    throw new TRPCError({ code: "FORBIDDEN", message: "A verified school administrator is required" });
  const [row] = await db
    .select({
      requestedClass: admissionApplications.requestedClass,
      assessmentAutoScore: admissionApplications.assessmentAutoScore,
      assessmentStartedAt: admissionApplications.assessmentStartedAt,
      assessmentExpiresAt: admissionApplications.assessmentExpiresAt,
      assessmentQuestionIds: admissionApplications.assessmentQuestionIds,
      assessmentSubmittedAt: admissionApplications.assessmentSubmittedAt,
    })
    .from(admissionApplications)
    .where(eq(admissionApplications.id, id))
    .limit(1);
  if (!row) throw new TRPCError({ code: "NOT_FOUND", message: "Admission application not found" });
  if (!row.assessmentSubmittedAt || row.assessmentAutoScore === null)
    throw new TRPCError({ code: "PRECONDITION_FAILED", message: "The submitted assessment is not ready for review" });
  const maximum = row.assessmentQuestionIds ? 0 : getAdmissionAssessmentWrittenMaximum(
    row.requestedClass,
    getAttemptDurationMinutes(row.requestedClass, row.assessmentStartedAt, row.assessmentExpiresAt),
  );
  if (writtenScore < 0 || writtenScore > maximum)
    throw new TRPCError({ code: "BAD_REQUEST", message: `Written score must be between 0 and ${maximum}` });
  if (!Number.isInteger(writtenScore * 2))
    throw new TRPCError({ code: "BAD_REQUEST", message: "Written score must use half-point increments" });

  await db
    .update(admissionApplications)
    .set({
      assessmentWrittenScore: writtenScore,
      assessmentScore: row.assessmentAutoScore + writtenScore,
      assessmentReviewedByEmail: email,
      assessmentReviewedAt: new Date(),
    })
    .where(eq(admissionApplications.id, id));
  return { id, assessmentScore: row.assessmentAutoScore + writtenScore };
}

function hashAdmissionAssessmentToken(token: string) {
  return createHash("sha256").update(token).digest("hex");
}

function getAttemptDurationMinutes(grade: string, startedAt: Date | null, expiresAt: Date | null) {
  if (!startedAt || !expiresAt) return getAdmissionAssessmentDurationMinutes(grade);
  return Math.round((expiresAt.getTime() - startedAt.getTime()) / 60_000);
}

function publicAssessment(row: {
  requestedClass: string;
  assessmentStartedAt: Date | null;
  assessmentExpiresAt: Date | null;
  assessmentSubmittedAt: Date | null;
  assessmentAutoScore: number | null;
  assessmentScore: number | null;
  assessmentQuestionIds?: string | null;
}) {
  if (row.assessmentSubmittedAt) {
    const durationMinutes = getAttemptDurationMinutes(
      row.requestedClass,
      row.assessmentStartedAt,
      row.assessmentExpiresAt,
    );
    let autoMaximum: number;
    let writtenMaximum: number;
    if (row.assessmentQuestionIds) {
      autoMaximum = getAdmissionAssessmentQuestionsByIds(
        parseAdmissionAssessmentQuestionIds(row.assessmentQuestionIds),
        row.requestedClass,
      ).length;
      writtenMaximum = 0;
    } else {
      const questions = getAdmissionAssessmentQuestions(row.requestedClass, durationMinutes);
      autoMaximum = questions.filter(question => question.type === "mcq").length;
      writtenMaximum = getAdmissionAssessmentWrittenMaximum(row.requestedClass, durationMinutes);
    }
    return {
      status: "submitted" as const,
      ...getPublicAdmissionAssessmentScore({
        autoScore: row.assessmentAutoScore,
        finalScore: row.assessmentScore,
        autoMaximum,
        writtenMaximum,
      }),
    };
  }
  const durationMinutes = getAttemptDurationMinutes(
    row.requestedClass,
    row.assessmentStartedAt,
    row.assessmentExpiresAt,
  );
  if (!row.assessmentStartedAt || !row.assessmentExpiresAt)
    return {
      status: "ready" as const,
      grade: row.requestedClass,
      durationMinutes,
      questionCount: row.assessmentQuestionIds
        ? parseAdmissionAssessmentQuestionIds(row.assessmentQuestionIds).length
        : getAdmissionAssessmentQuestions(row.requestedClass, durationMinutes).length,
    };
  if (row.assessmentExpiresAt.getTime() <= Date.now())
    return { status: "expired" as const };
  return {
    status: "in_progress" as const,
    grade: row.requestedClass,
    durationMinutes,
    expiresAt: row.assessmentExpiresAt,
    questions: getPublicAttemptQuestions(row.requestedClass, durationMinutes, row.assessmentQuestionIds ?? null),
  };
}

export async function getAdmissionAssessment(token: string) {
  const db = await requireDb();
  const [row] = await db
    .select({
      requestedClass: admissionApplications.requestedClass,
      status: admissionApplications.status,
      assessmentStartedAt: admissionApplications.assessmentStartedAt,
      assessmentExpiresAt: admissionApplications.assessmentExpiresAt,
      assessmentQuestionIds: admissionApplications.assessmentQuestionIds,
      assessmentSubmittedAt: admissionApplications.assessmentSubmittedAt,
      assessmentAutoScore: admissionApplications.assessmentAutoScore,
      assessmentScore: admissionApplications.assessmentScore,
    })
    .from(admissionApplications)
    .where(eq(admissionApplications.assessmentTokenHash, hashAdmissionAssessmentToken(token)))
    .limit(1);
  if (!row) throw new TRPCError({ code: "NOT_FOUND", message: "Assessment link was not found" });
  if (row.status === "rejected")
    throw new TRPCError({ code: "FORBIDDEN", message: "This admission request is closed" });
  if (!row.assessmentStartedAt && !row.assessmentSubmittedAt) {
    const [savedSettings] = await db.select().from(admissionAssessmentSettings)
      .where(eq(admissionAssessmentSettings.grade, row.requestedClass)).limit(1);
    const ids = savedSettings
      ? parseAdmissionAssessmentQuestionIds(savedSettings.questionIds)
      : getDefaultAdmissionAssessmentQuestionIds(row.requestedClass);
    getAdmissionAssessmentQuestionsByIds(ids, row.requestedClass);
    return {
      status: "ready" as const,
      grade: row.requestedClass,
      durationMinutes: savedSettings?.durationMinutes ?? getAdmissionAssessmentDurationMinutes(row.requestedClass),
      questionCount: ids.length,
    };
  }
  return publicAssessment(row);
}

export async function startAdmissionAssessment(token: string) {
  const db = await requireDb();
  const tokenHash = hashAdmissionAssessmentToken(token);
  return db.transaction(async tx => {
    const [row] = await tx
      .select({
        id: admissionApplications.id,
        requestedClass: admissionApplications.requestedClass,
        status: admissionApplications.status,
        assessmentStartedAt: admissionApplications.assessmentStartedAt,
        assessmentExpiresAt: admissionApplications.assessmentExpiresAt,
        assessmentQuestionIds: admissionApplications.assessmentQuestionIds,
        assessmentSubmittedAt: admissionApplications.assessmentSubmittedAt,
        assessmentAutoScore: admissionApplications.assessmentAutoScore,
        assessmentScore: admissionApplications.assessmentScore,
      })
      .from(admissionApplications)
      .where(eq(admissionApplications.assessmentTokenHash, tokenHash))
      .limit(1)
      .for("update");
    if (!row) throw new TRPCError({ code: "NOT_FOUND", message: "Assessment link was not found" });
    if (row.status === "rejected")
      throw new TRPCError({ code: "FORBIDDEN", message: "This admission request is closed" });
    if (row.assessmentSubmittedAt) return publicAssessment(row);
    if (row.assessmentStartedAt && row.assessmentExpiresAt)
      return publicAssessment(row);

    const [savedSettings] = await tx.select().from(admissionAssessmentSettings)
      .where(eq(admissionAssessmentSettings.grade, row.requestedClass)).limit(1);
    const questionIds = savedSettings
      ? parseAdmissionAssessmentQuestionIds(savedSettings.questionIds)
      : getDefaultAdmissionAssessmentQuestionIds(row.requestedClass);
    getAdmissionAssessmentQuestionsByIds(questionIds, row.requestedClass);
    const durationMinutes = savedSettings?.durationMinutes ?? getAdmissionAssessmentDurationMinutes(row.requestedClass);
    const startedAt = new Date();
    const expiresAt = new Date(startedAt.getTime() + durationMinutes * 60 * 1000);
    const serializedIds = JSON.stringify(questionIds);
    await tx.update(admissionApplications).set({
      assessmentStartedAt: startedAt,
      assessmentExpiresAt: expiresAt,
      assessmentQuestionIds: serializedIds,
    }).where(eq(admissionApplications.id, row.id));
    return publicAssessment({ ...row, assessmentStartedAt: startedAt, assessmentExpiresAt: expiresAt, assessmentQuestionIds: serializedIds });
  });
}

export async function submitAdmissionAssessment(
  token: string,
  answers: Array<{ questionId: string; value: number | string | null }>
) {
  const db = await requireDb();
  const tokenHash = hashAdmissionAssessmentToken(token);
  return db.transaction(async tx => {
    const [row] = await tx
      .select({
        id: admissionApplications.id,
        requestedClass: admissionApplications.requestedClass,
        status: admissionApplications.status,
        assessmentExpiresAt: admissionApplications.assessmentExpiresAt,
        assessmentStartedAt: admissionApplications.assessmentStartedAt,
        assessmentSubmittedAt: admissionApplications.assessmentSubmittedAt,
        assessmentAnswers: admissionApplications.assessmentAnswers,
        assessmentQuestionIds: admissionApplications.assessmentQuestionIds,
      })
      .from(admissionApplications)
      .where(eq(admissionApplications.assessmentTokenHash, tokenHash))
      .limit(1)
      .for("update");
    if (!row) throw new TRPCError({ code: "NOT_FOUND", message: "Assessment link was not found" });
    if (row.status === "rejected")
      throw new TRPCError({ code: "FORBIDDEN", message: "This admission request is closed" });
    if (row.assessmentSubmittedAt)
      throw new TRPCError({ code: "CONFLICT", message: "The assessment has already been submitted" });
    if (!row.assessmentStartedAt || !row.assessmentExpiresAt)
      throw new TRPCError({ code: "PRECONDITION_FAILED", message: "Start the assessment before submitting" });
    if (!isAdmissionAssessmentSubmissionWithinGrace(row.assessmentExpiresAt))
      throw new TRPCError({ code: "FORBIDDEN", message: "The assessment submission window has expired" });

    const durationMinutes = getAttemptDurationMinutes(
      row.requestedClass,
      row.assessmentStartedAt,
      row.assessmentExpiresAt,
    );
    let autoScore: number;
    let autoMaximum: number;
    let writtenMaximum: number;
    let hasWrittenQuestions: boolean;
    try {
      if (row.assessmentQuestionIds) {
        const ids = parseAdmissionAssessmentQuestionIds(row.assessmentQuestionIds);
        const selectedQuestions = getAdmissionAssessmentQuestionsByIds(ids, row.requestedClass);
        autoScore = scoreAdmissionMCQAssessment(selectedQuestions, answers);
        autoMaximum = selectedQuestions.length;
        writtenMaximum = 0;
        hasWrittenQuestions = false;
      } else {
        autoScore = scoreAdmissionAssessment(row.requestedClass, answers, durationMinutes);
        const questions = getAdmissionAssessmentQuestions(row.requestedClass, durationMinutes);
        autoMaximum = questions.filter(question => question.type === "mcq").length;
        writtenMaximum = getAdmissionAssessmentWrittenMaximum(row.requestedClass, durationMinutes);
        hasWrittenQuestions = writtenMaximum > 0;
      }
    } catch {
      throw new TRPCError({
        code: "BAD_REQUEST",
        message: "Assessment responses are invalid for this question set",
      });
    }
    await tx
      .update(admissionApplications)
      .set({
        assessmentSubmittedAt: new Date(),
        assessmentAnswers: JSON.stringify(answers),
        assessmentAutoScore: autoScore,
        assessmentScore: hasWrittenQuestions ? null : autoScore,
      })
      .where(eq(admissionApplications.id, row.id));
    return {
      status: "submitted" as const,
      ...getPublicAdmissionAssessmentScore({
        autoScore,
        finalScore: hasWrittenQuestions ? null : autoScore,
        autoMaximum,
        writtenMaximum,
      }),
    };
  });
}

export async function saveStudent(
  id: string | undefined,
  student: {
    name: string;
    email: string;
    phone: string;
    guardian: string;
    classId: string;
    departmentId: string;
    enrolledOn: string;
    totalFee: number;
    guardianEmail: string | null;
    guardianEmailVerified: boolean;
    studentEmailVerified: boolean;
    dateOfBirth: string | null;
    gender: "female" | "male" | "unspecified";
  }
) {
  const schoolClass = await requireClass(student.classId);
  if (schoolClass.departmentId !== student.departmentId) {
    throw new TRPCError({
      code: "BAD_REQUEST",
      message: "Student department must match the selected class",
    });
  }
  const db = await requireDb();
  const studentId = id ?? randomUUID();
  const email = normalizeSchoolEmail(student.email) ?? null;
  const guardianEmail = normalizeSchoolEmail(student.guardianEmail) ?? null;
  let studentEmailVerified = student.studentEmailVerified;
  let guardianEmailVerified = student.guardianEmailVerified;
  if (id) {
    const [existing] = await db
      .select({ email: students.email, guardianEmail: students.guardianEmail })
      .from(students)
      .where(eq(students.id, id))
      .limit(1);
    studentEmailVerified = emailVerificationSurvivesChange(
      existing?.email,
      email,
      studentEmailVerified
    );
    guardianEmailVerified = emailVerificationSurvivesChange(
      existing?.guardianEmail,
      guardianEmail,
      guardianEmailVerified
    );
  }
  const values = {
    ...student,
    id: studentId,
    email,
    guardianEmail,
    guardianEmailVerified,
    studentEmailVerified,
    dateOfBirth: student.dateOfBirth || null,
  };
  await db
    .insert(students)
    .values(values)
    .onDuplicateKeyUpdate({
      set: {
        name: values.name,
        email: values.email,
        phone: values.phone,
        guardian: values.guardian,
        guardianEmail: values.guardianEmail,
        guardianEmailVerified: values.guardianEmailVerified,
        studentEmailVerified: values.studentEmailVerified,
        dateOfBirth: values.dateOfBirth,
        gender: values.gender,
        classId: values.classId,
        departmentId: values.departmentId,
        enrolledOn: values.enrolledOn,
        totalFee: values.totalFee,
      },
    });
  return { id: studentId };
}

export async function createClass(input: {
  name: string;
  departmentId: string;
  teacher: string;
  room: string;
}) {
  await requireDepartment(input.departmentId);
  const id = randomUUID();
  const db = await requireDb();
  await db.insert(schoolClasses).values({ id, ...input });
  return { id };
}

export async function createDepartment(input: { name: string; head: string }) {
  const id = randomUUID();
  const db = await requireDb();
  await db.insert(departments).values({ id, ...input });
  return { id };
}

export async function saveAttendance(input: {
  studentId: string;
  date: string;
  status: "Prezante" | "An reta" | "Absans" | "Eskize" | null;
}) {
  await requireStudent(input.studentId);
  const db = await requireDb();
  const condition = and(
    eq(attendance.studentId, input.studentId),
    eq(attendance.date, input.date)
  );
  if (input.status === null) {
    await db.delete(attendance).where(condition);
    return { removed: true };
  }
  const [existing] = await db
    .select({ id: attendance.id })
    .from(attendance)
    .where(condition)
    .limit(1);
  if (existing)
    await db
      .update(attendance)
      .set({ status: input.status })
      .where(eq(attendance.id, existing.id));
  else
    await db
      .insert(attendance)
      .values({ id: randomUUID(), ...input, status: input.status });
  return { removed: false };
}

export async function saveGrade(
  id: string | undefined,
  grade: {
    studentId: string;
    subject: string;
    score: number;
    maxScore: number;
    term: string;
    schoolYear: string;
    date: string;
  },
  teacherEmail?: string,
) {
  const db = await requireDb();
  const [student] = await db.select().from(students).where(eq(students.id, grade.studentId)).limit(1);
  if (!student) throw new TRPCError({ code: "NOT_FOUND", message: "Student not found" });
  const [schoolClass] = await db.select().from(schoolClasses).where(eq(schoolClasses.id, student.classId)).limit(1);
  if (!schoolClass) throw new TRPCError({ code: "NOT_FOUND", message: "Class not found" });
  const [existingGrade] = id ? await db.select().from(grades).where(eq(grades.id, id)).limit(1) : [];
  if (!/^\d{4}-\d{4}$/.test(grade.schoolYear) && !(id && grade.schoolYear === "" && existingGrade?.schoolYear === ""))
    throw new TRPCError({ code: "BAD_REQUEST", message: "A valid school year is required for new grades" });
  if (![10, 100].includes(grade.maxScore) || grade.score < 0 || grade.score > grade.maxScore)
    throw new TRPCError({ code: "BAD_REQUEST", message: "Invalid grade scale" });
  const allowedSubjects = subjectsForClassName(schoolClass.name) as readonly string[];
  if (teacherEmail) {
    const email = normalizeSchoolEmail(teacherEmail);
    if (!email || grade.maxScore !== 10 || !allowedSubjects.includes(grade.subject))
      throw new TRPCError({ code: "FORBIDDEN", message: "Teacher grade is outside the assigned school scale" });
    const [assignment] = await db.select({ id: teacherAssignments.id }).from(teacherAssignments).where(and(
      eq(teacherAssignments.teacherEmail, email),
      eq(teacherAssignments.classId, student.classId),
      eq(teacherAssignments.subject, grade.subject),
    )).limit(1);
    if (!assignment) throw new TRPCError({ code: "FORBIDDEN", message: "This class and subject are not assigned to the teacher" });
  } else if (!allowedSubjects.includes(grade.subject)) {
    if (!existingGrade || existingGrade.studentId !== grade.studentId || existingGrade.subject !== grade.subject)
      throw new TRPCError({ code: "BAD_REQUEST", message: "Select a subject that belongs to the student's class" });
  }
  const gradeId = id ?? randomUUID();
  await db
    .insert(grades)
    .values({ id: gradeId, ...grade })
    .onDuplicateKeyUpdate({ set: { ...grade } });
  return { id: gradeId };
}

export async function deleteGrade(id: string) {
  const db = await requireDb();
  await db.delete(grades).where(eq(grades.id, id));
  return { deleted: true };
}

export async function listTeacherWorkspace(emailValue: string) {
  const email = normalizeSchoolEmail(emailValue);
  if (!email) return { assignments: [] };
  const db = await requireDb();
  const assignments = await db.select().from(teacherAssignments).where(eq(teacherAssignments.teacherEmail, email));
  if (!assignments.length) return { assignments: [] };
  const classIds = [...new Set(assignments.map(item => item.classId))];
  const [classRows, studentRows] = await Promise.all([
    db.select().from(schoolClasses).where(inArray(schoolClasses.id, classIds)),
    db.select({ id: students.id, name: students.name, classId: students.classId }).from(students).where(inArray(students.classId, classIds)),
  ]);
  const ids = studentRows.map(item => item.id);
  const gradeRows = ids.length ? await db.select().from(grades).where(inArray(grades.studentId, ids)) : [];
  return {
    assignments: assignments.map(assignment => ({
      ...assignment,
      className: classRows.find(item => item.id === assignment.classId)?.name ?? "",
      students: studentRows.filter(item => item.classId === assignment.classId).map(student => ({
        ...student,
        grades: gradeRows.filter(item => item.studentId === student.id && item.subject === assignment.subject),
      })),
    })),
  };
}

export async function saveTeacherGrade(email: string, input: Parameters<typeof saveGrade>[1]) {
  return saveGrade(undefined, input, email);
}

export async function createTeacherAssignment(input: {
  teacherEmail: string; classId: string; subject: string;
}, assignedByEmail: string) {
  const email = normalizeSchoolEmail(input.teacherEmail);
  if (!email) throw new TRPCError({ code: "BAD_REQUEST", message: "A valid teacher email is required" });
  const db = await requireDb();
  const [staff] = await db.select({ id: schoolStaff.id }).from(schoolStaff).where(eq(schoolStaff.email, email)).limit(1);
  if (!staff) throw new TRPCError({ code: "BAD_REQUEST", message: "Add this teacher to the staff directory first" });
  const schoolClass = await requireClass(input.classId);
  const [classRow] = await db.select().from(schoolClasses).where(eq(schoolClasses.id, input.classId)).limit(1);
  if (!classRow || !(subjectsForClassName(classRow.name) as readonly string[]).includes(input.subject))
    throw new TRPCError({ code: "BAD_REQUEST", message: "Subject does not belong to this class" });
  const [existing] = await db.select({ id: teacherAssignments.id }).from(teacherAssignments).where(and(
    eq(teacherAssignments.teacherEmail, email), eq(teacherAssignments.classId, schoolClass.id), eq(teacherAssignments.subject, input.subject),
  )).limit(1);
  if (existing) return { id: existing.id };
  const id = randomUUID();
  await db.insert(teacherAssignments).values({ id, teacherEmail: email, classId: schoolClass.id, subject: input.subject, assignedByEmail: normalizeSchoolEmail(assignedByEmail) ?? "" });
  return { id };
}

export async function deleteTeacherAssignment(id: string) {
  const db = await requireDb();
  await db.delete(teacherAssignments).where(eq(teacherAssignments.id, id));
  return { deleted: true };
}

export async function saveAnnualOutcome(input: {
  studentId: string; schoolYear: string; outcome: "admis" | "maintenu" | "admis_ailleurs" | "maintenu_ailleurs";
}, adminEmail: string) {
  await requireStudent(input.studentId);
  const db = await requireDb();
  const id = randomUUID();
  await db.insert(studentAnnualOutcomes).values({
    id, studentId: input.studentId, schoolYear: input.schoolYear, outcome: input.outcome,
    decidedByEmail: normalizeSchoolEmail(adminEmail) ?? "",
  }).onDuplicateKeyUpdate({ set: { outcome: input.outcome, decidedByEmail: normalizeSchoolEmail(adminEmail) ?? "", updatedAt: new Date() } });
  return { saved: true };
}

export async function createPayment(payment: {
  studentId: string;
  amount: number;
  paidOn: string;
  method: string;
  reference: string;
}) {
  await requireStudent(payment.studentId);
  const id = randomUUID();
  const db = await requireDb();
  await db.insert(payments).values({ id, ...payment });
  return { id };
}

export async function createStaff(staff: {
  name: string;
  title: string;
  email: string;
  phone: string;
  department: string;
}) {
  const id = randomUUID();
  const db = await requireDb();
  await db.insert(schoolStaff).values({ id, ...staff });
  return { id };
}

export async function updateStaff(
  id: string,
  staff: {
    name: string;
    title: string;
    email: string;
    phone: string;
    department: string;
  }
) {
  const db = await requireDb();
  const result = await db
    .update(schoolStaff)
    .set(staff)
    .where(eq(schoolStaff.id, id));
  if (result[0].affectedRows === 0)
    throw new TRPCError({
      code: "NOT_FOUND",
      message: "Staff member not found",
    });
  return { id };
}

export async function deleteStaff(id: string) {
  const db = await requireDb();
  const result = await db.delete(schoolStaff).where(eq(schoolStaff.id, id));
  if (result[0].affectedRows === 0)
    throw new TRPCError({
      code: "NOT_FOUND",
      message: "Staff member not found",
    });
  return { success: true };
}

function studentForPortal(row: typeof students.$inferSelect) {
  return {
    id: row.id,
    name: row.name,
    dateOfBirth: row.dateOfBirth,
    classId: row.classId,
    enrolledOn: row.enrolledOn,
    totalFee: row.totalFee,
  };
}

async function getClassSummary(classId: string) {
  const db = await requireDb();
  const [schoolClass] = await db
    .select({ id: schoolClasses.id, name: schoolClasses.name })
    .from(schoolClasses)
    .where(eq(schoolClasses.id, classId))
    .limit(1);
  if (!schoolClass)
    throw new TRPCError({
      code: "NOT_FOUND",
      message: "Student class not found",
    });
  const members = await db
    .select({ gender: students.gender })
    .from(students)
    .where(eq(students.classId, classId));
  return summarizeClass(
    schoolClass.id,
    schoolClass.name,
    members.map(member => member.gender)
  );
}

export async function getPortalData(
  authenticatedEmail: string | null | undefined
) {
  const email = normalizeSchoolEmail(authenticatedEmail);
  if (!email) {
    throw new TRPCError({
      code: "FORBIDDEN",
      message: "School record access requires a linked OAuth email",
    });
  }
  const db = await requireDb();

  // MySQL's default collations may compare email strings case-insensitively, so the
  // final identity decision is repeated with exact JavaScript string equality.
  const [possibleChildren, possibleStudents] = await Promise.all([
    db
      .select()
      .from(students)
      .where(
        and(
          eq(students.guardianEmail, email),
          eq(students.guardianEmailVerified, true)
        )
      ),
    db
      .select()
      .from(students)
      .where(
        and(eq(students.email, email), eq(students.studentEmailVerified, true))
      ),
  ]);
  const children = possibleChildren.filter(
    student =>
      student.guardianEmailVerified &&
      exactEmailMatch(email, student.guardianEmail)
  );
  const linkedStudents = possibleStudents.filter(
    student =>
      student.studentEmailVerified && exactEmailMatch(email, student.email)
  );
  const portalRole = resolvePortalRole(children.length, linkedStudents.length);
  if (portalRole === "ambiguous" || portalRole === "none") {
    throw new TRPCError({
      code: "FORBIDDEN",
      message: "No uniquely verified school record is linked to this account",
    });
  }

  if (portalRole === "parent") {
    return {
      access: "parent" as const,
      children: await Promise.all(
        children.map(async student => {
          const [childGrades, childAttendance, childPayments, childOutcomes, classSummary] =
            await Promise.all([
              db.select().from(grades).where(eq(grades.studentId, student.id)),
              db
                .select()
                .from(attendance)
                .where(eq(attendance.studentId, student.id)),
              db
                .select()
                .from(payments)
                .where(eq(payments.studentId, student.id)),
              db.select().from(studentAnnualOutcomes).where(eq(studentAnnualOutcomes.studentId, student.id)),
              getClassSummary(student.classId),
            ]);
          return {
            student: studentForPortal(student),
            grades: childGrades,
            attendance: childAttendance,
            payments: childPayments,
            annualOutcomes: childOutcomes,
            classSummary,
          };
        })
      ),
    };
  }

  const student = linkedStudents[0];
  if (portalRole === "student" && student) {
    const classSummary = await getClassSummary(student.classId);
    return {
      access: "student" as const,
      student: {
        id: student.id,
        name: student.name,
        classId: student.classId,
        className: classSummary.name,
      },
      classSummary,
    };
  }

  throw new TRPCError({
    code: "FORBIDDEN",
    message: "No uniquely verified school record is linked to this account",
  });
}
