import {
  boolean,
  double,
  index,
  int,
  mysqlEnum,
  mysqlTable,
  text,
  timestamp,
  uniqueIndex,
  varchar,
} from "drizzle-orm/mysql-core";

/** Core user table backing the existing Manus OAuth flow. */
export const users = mysqlTable("users", {
  id: int("id").autoincrement().primaryKey(),
  openId: varchar("openId", { length: 64 }).notNull().unique(),
  name: text("name"),
  email: varchar("email", { length: 320 }),
  loginMethod: varchar("loginMethod", { length: 64 }),
  role: mysqlEnum("role", ["user", "admin"]).default("user").notNull(),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
  lastSignedIn: timestamp("lastSignedIn").defaultNow().notNull(),
});

export type User = typeof users.$inferSelect;
export type InsertUser = typeof users.$inferInsert;

export const departments = mysqlTable("departments", {
  id: varchar("id", { length: 36 }).primaryKey(),
  name: varchar("name", { length: 160 }).notNull(),
  head: varchar("head", { length: 200 }).notNull().default(""),
});

export const schoolClasses = mysqlTable(
  "school_classes",
  {
    id: varchar("id", { length: 36 }).primaryKey(),
    name: varchar("name", { length: 160 }).notNull(),
    departmentId: varchar("departmentId", { length: 36 })
      .notNull()
      .references(() => departments.id),
    teacher: varchar("teacher", { length: 200 }).notNull().default(""),
    room: varchar("room", { length: 120 }).notNull().default(""),
  },
  table => ({
    departmentIdx: index("school_classes_department_idx").on(
      table.departmentId
    ),
  })
);

export const students = mysqlTable(
  "students",
  {
    id: varchar("id", { length: 36 }).primaryKey(),
    name: varchar("name", { length: 200 }).notNull(),
    email: varchar("email", { length: 320 }),
    phone: varchar("phone", { length: 48 }).notNull().default(""),
    guardian: varchar("guardian", { length: 200 }).notNull().default(""),
    guardianEmail: varchar("guardianEmail", { length: 320 }),
    guardianEmailVerified: boolean("guardianEmailVerified").notNull().default(false),
    studentEmailVerified: boolean("studentEmailVerified").notNull().default(false),
    dateOfBirth: varchar("dateOfBirth", { length: 10 }),
    gender: mysqlEnum("gender", ["female", "male", "unspecified"])
      .notNull()
      .default("unspecified"),
    classId: varchar("classId", { length: 36 })
      .notNull()
      .references(() => schoolClasses.id),
    departmentId: varchar("departmentId", { length: 36 })
      .notNull()
      .references(() => departments.id),
    enrolledOn: varchar("enrolledOn", { length: 10 }).notNull(),
    totalFee: int("totalFee").notNull().default(0),
  },
  table => ({
    emailIdx: index("students_email_idx").on(table.email),
    guardianEmailIdx: index("students_guardian_email_idx").on(
      table.guardianEmail
    ),
    classIdx: index("students_class_idx").on(table.classId),
    departmentIdx: index("students_department_idx").on(table.departmentId),
  })
);

export const attendance = mysqlTable(
  "attendance",
  {
    id: varchar("id", { length: 36 }).primaryKey(),
    studentId: varchar("studentId", { length: 36 })
      .notNull()
      .references(() => students.id),
    date: varchar("date", { length: 10 }).notNull(),
    status: mysqlEnum("status", [
      "Prezante",
      "An reta",
      "Absans",
      "Eskize",
    ]).notNull(),
  },
  table => ({
    studentDateUnique: uniqueIndex("attendance_student_date_unique").on(
      table.studentId,
      table.date
    ),
  })
);

export const grades = mysqlTable(
  "grades",
  {
    id: varchar("id", { length: 36 }).primaryKey(),
    studentId: varchar("studentId", { length: 36 })
      .notNull()
      .references(() => students.id),
    subject: varchar("subject", { length: 160 }).notNull(),
    score: int("score").notNull(),
    maxScore: int("maxScore").notNull().default(100),
    term: varchar("term", { length: 120 }).notNull(),
    schoolYear: varchar("schoolYear", { length: 9 }).notNull().default(""),
    date: varchar("date", { length: 10 }).notNull(),
  },
  table => ({
    studentIdx: index("grades_student_idx").on(table.studentId),
  })
);

export const teacherAssignments = mysqlTable(
  "teacher_assignments",
  {
    id: varchar("id", { length: 36 }).primaryKey(),
    teacherEmail: varchar("teacherEmail", { length: 320 }).notNull(),
    classId: varchar("classId", { length: 36 })
      .notNull()
      .references(() => schoolClasses.id),
    subject: varchar("subject", { length: 160 }).notNull(),
    assignedByEmail: varchar("assignedByEmail", { length: 320 }).notNull(),
    createdAt: timestamp("createdAt").defaultNow().notNull(),
  },
  table => ({
    teacherIdx: index("teacher_assignments_email_idx").on(table.teacherEmail),
    classIdx: index("teacher_assignments_class_idx").on(table.classId),
    uniqueAssignment: uniqueIndex("teacher_assignment_unique").on(
      table.teacherEmail,
      table.classId,
      table.subject,
    ),
  }),
);

export const studentAnnualOutcomes = mysqlTable(
  "student_annual_outcomes",
  {
    id: varchar("id", { length: 36 }).primaryKey(),
    studentId: varchar("studentId", { length: 36 })
      .notNull()
      .references(() => students.id),
    schoolYear: varchar("schoolYear", { length: 20 }).notNull(),
    outcome: mysqlEnum("outcome", [
      "admis",
      "maintenu",
      "admis_ailleurs",
      "maintenu_ailleurs",
    ]).notNull(),
    decidedByEmail: varchar("decidedByEmail", { length: 320 }).notNull(),
    updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
  },
  table => ({
    studentYearUnique: uniqueIndex("student_annual_outcome_unique").on(
      table.studentId,
      table.schoolYear,
    ),
  }),
);

export const payments = mysqlTable(
  "payments",
  {
    id: varchar("id", { length: 36 }).primaryKey(),
    studentId: varchar("studentId", { length: 36 })
      .notNull()
      .references(() => students.id),
    amount: int("amount").notNull(),
    paidOn: varchar("paidOn", { length: 10 }).notNull(),
    method: varchar("method", { length: 100 }).notNull(),
    reference: varchar("reference", { length: 160 }).notNull().default(""),
  },
  table => ({
    studentIdx: index("payments_student_idx").on(table.studentId),
  })
);

export const schoolStaff = mysqlTable("school_staff", {
  id: varchar("id", { length: 36 }).primaryKey(),
  name: varchar("name", { length: 200 }).notNull(),
  title: varchar("title", { length: 160 }).notNull(),
  email: varchar("email", { length: 320 }).notNull().default(""),
  phone: varchar("phone", { length: 48 }).notNull().default(""),
  department: varchar("department", { length: 160 }).notNull().default(""),
});

export const schoolGallery = mysqlTable(
  "school_gallery",
  {
    id: varchar("id", { length: 36 }).primaryKey(),
    title: varchar("title", { length: 160 }).notNull(),
    caption: text("caption").notNull(),
    imageKey: varchar("imageKey", { length: 512 }).notNull(),
    consentConfirmed: boolean("consentConfirmed").notNull().default(false),
    consentConfirmedByEmail: varchar("consentConfirmedByEmail", {
      length: 320,
    }).notNull(),
    consentConfirmedAt: timestamp("consentConfirmedAt").defaultNow().notNull(),
    status: mysqlEnum("status", ["pending", "approved", "hidden"])
      .notNull()
      .default("pending"),
    createdAt: timestamp("createdAt").defaultNow().notNull(),
    approvedByEmail: varchar("approvedByEmail", { length: 320 }),
    approvedAt: timestamp("approvedAt"),
  },
  table => ({
    visibilityIdx: index("school_gallery_visibility_idx").on(
      table.status,
      table.consentConfirmed,
      table.createdAt
    ),
  })
);

export const parentFeedback = mysqlTable(
  "parent_feedback",
  {
    id: varchar("id", { length: 36 }).primaryKey(),
    parentEmail: varchar("parentEmail", { length: 320 }).notNull(),
    body: text("body").notNull(),
    status: mysqlEnum("status", ["submitted", "reviewed"])
      .notNull()
      .default("submitted"),
    createdAt: timestamp("createdAt").defaultNow().notNull(),
    reviewedByEmail: varchar("reviewedByEmail", { length: 320 }),
    reviewedAt: timestamp("reviewedAt"),
  },
  table => ({
    parentStatusIdx: index("parent_feedback_parent_status_idx").on(
      table.parentEmail,
      table.status,
      table.createdAt
    ),
  })
);

export const admissionApplications = mysqlTable(
  "admission_applications",
  {
    id: varchar("id", { length: 36 }).primaryKey(),
    studentName: varchar("studentName", { length: 200 }).notNull(),
    requestedClass: varchar("requestedClass", { length: 24 }).notNull(),
    guardianName: varchar("guardianName", { length: 200 }).notNull(),
    guardianEmail: varchar("guardianEmail", { length: 320 }).notNull(),
    guardianPhone: varchar("guardianPhone", { length: 48 }).notNull(),
    privacyAcknowledgedAt: timestamp("privacyAcknowledgedAt").notNull(),
    status: mysqlEnum("status", ["pending", "approved", "rejected"])
      .notNull()
      .default("pending"),
    createdAt: timestamp("createdAt").defaultNow().notNull(),
    reviewedByEmail: varchar("reviewedByEmail", { length: 320 }),
    reviewedAt: timestamp("reviewedAt"),
    assessmentTokenHash: varchar("assessmentTokenHash", { length: 64 }),
    assessmentStartedAt: timestamp("assessmentStartedAt"),
    assessmentExpiresAt: timestamp("assessmentExpiresAt"),
    assessmentQuestionIds: text("assessmentQuestionIds"),
    assessmentSubmittedAt: timestamp("assessmentSubmittedAt"),
    assessmentAnswers: text("assessmentAnswers"),
    assessmentAutoScore: int("assessmentAutoScore"),
    assessmentWrittenScore: double("assessmentWrittenScore"),
    assessmentScore: double("assessmentScore"),
    assessmentReviewedByEmail: varchar("assessmentReviewedByEmail", { length: 320 }),
    assessmentReviewedAt: timestamp("assessmentReviewedAt"),
  },
  table => ({
    guardianCreatedIdx: index("admission_applications_guardian_created_idx").on(
      table.guardianEmail,
      table.createdAt
    ),
    statusCreatedIdx: index("admission_applications_status_created_idx").on(
      table.status,
      table.createdAt
    ),
  })
);

export const admissionAssessmentSettings = mysqlTable("admission_assessment_settings", {
  grade: varchar("grade", { length: 24 }).primaryKey(),
  questionIds: text("questionIds").notNull(),
  durationMinutes: int("durationMinutes").notNull(),
  updatedByEmail: varchar("updatedByEmail", { length: 320 }).notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
});

export type Department = typeof departments.$inferSelect;
export type SchoolClass = typeof schoolClasses.$inferSelect;
export type Student = typeof students.$inferSelect;
export type AdmissionAssessmentSetting = typeof admissionAssessmentSettings.$inferSelect;
export type Attendance = typeof attendance.$inferSelect;
export type Grade = typeof grades.$inferSelect;
export type TeacherAssignment = typeof teacherAssignments.$inferSelect;
export type StudentAnnualOutcome = typeof studentAnnualOutcomes.$inferSelect;
export type Payment = typeof payments.$inferSelect;
export type SchoolStaff = typeof schoolStaff.$inferSelect;
export type SchoolGalleryItem = typeof schoolGallery.$inferSelect;
export type ParentFeedback = typeof parentFeedback.$inferSelect;
export type AdmissionApplication = typeof admissionApplications.$inferSelect;
