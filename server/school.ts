import { randomUUID } from "node:crypto";
import { and, eq } from "drizzle-orm";
import { TRPCError } from "@trpc/server";
import {
  attendance,
  departments,
  grades,
  payments,
  schoolClasses,
  schoolStaff,
  students,
} from "../drizzle/schema";
import {
  emailVerificationSurvivesChange,
  exactEmailMatch,
  normalizeSchoolEmail,
  resolvePortalRole,
  summarizeClass,
} from "./schoolAccess";
import { getDb } from "./db";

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
