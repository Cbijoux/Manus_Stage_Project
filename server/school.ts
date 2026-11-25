import { createHash, randomBytes, randomUUID } from "node:crypto";
import { and, asc, desc, eq, gte } from "drizzle-orm";
import { TRPCError } from "@trpc/server";
import {
  attendance,
  admissionApplications,
  departments,
  grades,
  parentFeedback,
  payments,
  schoolGallery,
  schoolClasses,
  schoolStaff,
  students,
} from "../drizzle/schema";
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
import { getAdmissionAssessmentDurationMinutes, requiresAdmissionAssessment } from "./schoolValidation";
import {
  getAdmissionAssessmentQuestions,
  getAdmissionAssessmentWrittenMaximum,
  getPublicAssessmentQuestions,
  scoreAdmissionAssessment,
} from "./admissionAssessmentBank";
import { storageGetSignedUrl, storagePut } from "./storage";

async function requireDb() {
  const db = await getDb();
  if (!db)
    throw new TRPCError({
      code: "INTERNAL_SERVER_ERROR",
      message: "Database is not available",
    });
  return db;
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
  ] = await Promise.all([
    db.select().from(students),
    db.select().from(schoolClasses),
    db.select().from(departments),
    db.select().from(attendance),
    db.select().from(grades),
    db.select().from(payments),
    db.select().from(schoolStaff),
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
      ? getAdmissionAssessmentQuestions(application.requestedClass, durationMinutes)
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
  const questions = getAdmissionAssessmentQuestions(row.requestedClass, durationMinutes);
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
    writtenMaximum: getAdmissionAssessmentWrittenMaximum(row.requestedClass, durationMinutes),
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
      assessmentSubmittedAt: admissionApplications.assessmentSubmittedAt,
    })
    .from(admissionApplications)
    .where(eq(admissionApplications.id, id))
    .limit(1);
  if (!row) throw new TRPCError({ code: "NOT_FOUND", message: "Admission application not found" });
  if (!row.assessmentSubmittedAt || row.assessmentAutoScore === null)
    throw new TRPCError({ code: "PRECONDITION_FAILED", message: "The submitted assessment is not ready for review" });
  const maximum = getAdmissionAssessmentWrittenMaximum(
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
}) {
  if (row.assessmentSubmittedAt) return { status: "submitted" as const };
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
      questionCount: getAdmissionAssessmentQuestions(row.requestedClass, durationMinutes).length,
    };
  if (row.assessmentExpiresAt.getTime() <= Date.now())
    return { status: "expired" as const };
  return {
    status: "in_progress" as const,
    grade: row.requestedClass,
    durationMinutes,
    expiresAt: row.assessmentExpiresAt,
    questions: getPublicAssessmentQuestions(row.requestedClass, durationMinutes),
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
      assessmentSubmittedAt: admissionApplications.assessmentSubmittedAt,
    })
    .from(admissionApplications)
    .where(eq(admissionApplications.assessmentTokenHash, hashAdmissionAssessmentToken(token)))
    .limit(1);
  if (!row) throw new TRPCError({ code: "NOT_FOUND", message: "Assessment link was not found" });
  if (row.status === "rejected")
    throw new TRPCError({ code: "FORBIDDEN", message: "This admission request is closed" });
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
        assessmentSubmittedAt: admissionApplications.assessmentSubmittedAt,
      })
      .from(admissionApplications)
      .where(eq(admissionApplications.assessmentTokenHash, tokenHash))
      .limit(1)
      .for("update");
    if (!row) throw new TRPCError({ code: "NOT_FOUND", message: "Assessment link was not found" });
    if (row.status === "rejected")
      throw new TRPCError({ code: "FORBIDDEN", message: "This admission request is closed" });
    if (row.assessmentSubmittedAt) return { status: "submitted" as const };
    if (row.assessmentStartedAt && row.assessmentExpiresAt)
      return publicAssessment(row);

    const startedAt = new Date();
    const durationMinutes = getAdmissionAssessmentDurationMinutes(row.requestedClass);
    const expiresAt = new Date(startedAt.getTime() + durationMinutes * 60 * 1000);
    await tx
      .update(admissionApplications)
      .set({ assessmentStartedAt: startedAt, assessmentExpiresAt: expiresAt })
      .where(eq(admissionApplications.id, row.id));
    return publicAssessment({ ...row, assessmentStartedAt: startedAt, assessmentExpiresAt: expiresAt });
  });
}

export async function submitAdmissionAssessment(
  token: string,
  answers: Array<{ questionId: string; value: number | string | null }>
) {
  const db = await requireDb();
  const tokenHash = hashAdmissionAssessmentToken(token);
  await db.transaction(async tx => {
    const [row] = await tx
      .select({
        id: admissionApplications.id,
        requestedClass: admissionApplications.requestedClass,
        status: admissionApplications.status,
        assessmentExpiresAt: admissionApplications.assessmentExpiresAt,
        assessmentStartedAt: admissionApplications.assessmentStartedAt,
        assessmentSubmittedAt: admissionApplications.assessmentSubmittedAt,
        assessmentAnswers: admissionApplications.assessmentAnswers,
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
    if (row.assessmentExpiresAt.getTime() <= Date.now())
      throw new TRPCError({ code: "FORBIDDEN", message: "The assessment time has expired" });

    const durationMinutes = getAttemptDurationMinutes(
      row.requestedClass,
      row.assessmentStartedAt,
      row.assessmentExpiresAt,
    );
    let autoScore: number;
    try {
      autoScore = scoreAdmissionAssessment(row.requestedClass, answers, durationMinutes);
    } catch {
      throw new TRPCError({
        code: "BAD_REQUEST",
        message: "Assessment responses are invalid for this question set",
      });
    }
    const hasWrittenQuestions = getAdmissionAssessmentQuestions(row.requestedClass, durationMinutes).some(
      question => question.type !== "mcq"
    );
    await tx
      .update(admissionApplications)
      .set({
        assessmentSubmittedAt: new Date(),
        assessmentAnswers: JSON.stringify(answers),
        assessmentAutoScore: autoScore,
        assessmentScore: hasWrittenQuestions ? null : autoScore,
      })
      .where(eq(admissionApplications.id, row.id));
  });
  return { submitted: true as const };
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
    term: string;
    date: string;
  }
) {
  await requireStudent(grade.studentId);
  const db = await requireDb();
  const gradeId = id ?? randomUUID();
  await db
    .insert(grades)
    .values({ id: gradeId, ...grade })
    .onDuplicateKeyUpdate({ set: { ...grade } });
  return { id: gradeId };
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
          const [childGrades, childAttendance, childPayments, classSummary] =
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
              getClassSummary(student.classId),
            ]);
          return {
            student: studentForPortal(student),
            grades: childGrades,
            attendance: childAttendance,
            payments: childPayments,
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
