import { TRPCError } from "@trpc/server";
import { z } from "zod";
import { protectedProcedure, publicProcedure } from "./_core/trpc";
import { schoolAdminProcedure, router } from "./_core/trpc";
import * as school from "./school";
import {
  admissionApplicationSchema,
  admissionApplicationStatusSchema,
  admissionAssessmentSubmissionSchema,
  admissionAssessmentTokenSchema,
  paymentSchema,
} from "./schoolValidation";

const validDate = z
  .string()
  .regex(/^\d{4}-\d{2}-\d{2}$/)
  .refine(value => {
    const date = new Date(`${value}T00:00:00.000Z`);
    return (
      Number.isFinite(date.getTime()) &&
      date.toISOString().slice(0, 10) === value
    );
  }, "Date must be a valid ISO calendar date");
const isoDate = z.union([validDate, z.literal(""), z.null()]);
const idSchema = z.string().min(1).max(36);
const nonEmpty = (max: number) => z.string().trim().min(1).max(max);
const studentSchema = z.object({
  name: nonEmpty(200),
  email: z.union([z.string().email().max(320), z.literal("")]),
  phone: z.string().max(48),
  guardian: z.string().max(200),
  classId: idSchema,
  departmentId: idSchema,
  enrolledOn: validDate,
  totalFee: z.number().int().nonnegative().max(2_000_000_000),
  guardianEmail: z.union([
    z.string().email().max(320),
    z.literal(""),
    z.null(),
  ]),
  guardianEmailVerified: z.boolean(),
  studentEmailVerified: z.boolean(),
  dateOfBirth: isoDate,
  gender: z.enum(["female", "male", "unspecified"]),
}).superRefine((student, context) => {
  if (student.guardianEmailVerified && !student.guardianEmail) {
    context.addIssue({
      code: "custom",
      path: ["guardianEmailVerified"],
      message: "A verified guardian email is required",
    });
  }
  if (student.studentEmailVerified && !student.email) {
    context.addIssue({
      code: "custom",
      path: ["studentEmailVerified"],
      message: "A verified student email is required",
    });
  }
});
const classSchema = z.object({
  name: nonEmpty(160),
  departmentId: idSchema,
  teacher: z.string().max(200),
  room: z.string().max(120),
});
const departmentSchema = z.object({
  name: nonEmpty(160),
  head: z.string().max(200),
});
const attendanceStatusSchema = z.enum([
  "Prezante",
  "An reta",
  "Absans",
  "Eskize",
]);
const gradeSchema = z.object({
  studentId: idSchema,
  subject: nonEmpty(160),
  score: z.number().int().min(0).max(100),
  maxScore: z.union([z.literal(10), z.literal(100)]),
  term: nonEmpty(120),
  schoolYear: z.union([z.string().regex(/^\d{4}-\d{4}$/), z.literal("")]),
  date: validDate,
}).superRefine((grade, context) => {
  if (grade.score > grade.maxScore) context.addIssue({ code: "custom", path: ["score"], message: "Score exceeds the selected scale" });
});
const staffSchema = z.object({
  name: nonEmpty(200),
  title: nonEmpty(160),
  email: z.union([z.string().email().max(320), z.literal("")]),
  phone: z.string().max(48),
  department: z.string().max(160),
});
const galleryUploadSchema = z.object({
  title: nonEmpty(160),
  caption: z.string().trim().max(500),
  imageBase64: z.string().min(1).max(4_194_304),
  mimeType: z.enum(["image/jpeg", "image/png", "image/webp"]),
  consentConfirmed: z.literal(true),
});

export const schoolRouter = router({
  admissions: router({
    submit: publicProcedure
      .input(admissionApplicationSchema)
      .mutation(({ input }) => {
        if (input.website.trim()) return { submitted: true as const };
        return school.submitAdmissionApplication(input);
      }),
    assessment: publicProcedure
      .input(z.object({ token: admissionAssessmentTokenSchema }))
      .query(({ input }) => school.getAdmissionAssessment(input.token)),
    startAssessment: publicProcedure
      .input(z.object({ token: admissionAssessmentTokenSchema }))
      .mutation(({ input }) => school.startAdmissionAssessment(input.token)),
    submitAssessment: publicProcedure
      .input(admissionAssessmentSubmissionSchema)
      .mutation(({ input }) => school.submitAdmissionAssessment(input.token, input.answers)),
  }),
  gallery: router({
    publicList: publicProcedure.query(() => school.getPublicGallery()),
  }),
  admin: router({
    getData: schoolAdminProcedure.query(() => school.getAdminData()),
    galleryList: schoolAdminProcedure.query(() => school.getAdminGallery()),
    uploadGalleryPhoto: schoolAdminProcedure
      .input(galleryUploadSchema)
      .mutation(({ ctx, input }) => {
        if (!ctx.user.email)
          throw new TRPCError({ code: "FORBIDDEN", message: "Administrator email is required" });
        return school.uploadGalleryPhoto({ ...input, adminEmail: ctx.user.email });
      }),
    setGalleryStatus: schoolAdminProcedure
      .input(z.object({ id: idSchema, status: z.enum(["pending", "approved", "hidden"]) }))
      .mutation(({ ctx, input }) => {
        if (!ctx.user.email)
          throw new TRPCError({ code: "FORBIDDEN", message: "Administrator email is required" });
        return school.setGalleryStatus(input.id, input.status, ctx.user.email);
      }),
    feedbackList: schoolAdminProcedure.query(() => school.getParentFeedbackForAdmin()),
    markFeedbackReviewed: schoolAdminProcedure
      .input(z.object({ id: idSchema }))
      .mutation(({ ctx, input }) => {
        if (!ctx.user.email)
          throw new TRPCError({ code: "FORBIDDEN", message: "Administrator email is required" });
        return school.markParentFeedbackReviewed(input.id, ctx.user.email);
      }),
    admissionAssessmentQuestionSettings: schoolAdminProcedure.query(() =>
      school.getAdmissionAssessmentQuestionSettingsForAdmin()
    ),
    saveAdmissionAssessmentQuestionSettings: schoolAdminProcedure
      .input(z.object({
        grade: z.enum(["7e AF", "8e AF", "9e AF", "NS1", "NS2", "NS3", "NS4"]),
        questionIds: z.array(z.string().min(1).max(32)).min(1).max(100),
        durationMinutes: z.number().int().min(1).max(240),
      }))
      .mutation(({ ctx, input }) => {
        if (!ctx.user.email)
          throw new TRPCError({ code: "FORBIDDEN", message: "Administrator email is required" });
        return school.saveAdmissionAssessmentQuestionSettings(input, ctx.user.email);
      }),
    admissionApplications: schoolAdminProcedure.query(() =>
      school.getAdmissionApplicationsForAdmin()
    ),
    setAdmissionApplicationStatus: schoolAdminProcedure
      .input(z.object({ id: idSchema, status: admissionApplicationStatusSchema }))
      .mutation(({ ctx, input }) => {
        if (!ctx.user.email)
          throw new TRPCError({ code: "FORBIDDEN", message: "Administrator email is required" });
        return school.setAdmissionApplicationStatus(input.id, input.status, ctx.user.email);
      }),
    admissionAssessmentReview: schoolAdminProcedure
      .input(z.object({ id: idSchema }))
      .query(({ input }) => school.getAdmissionAssessmentForAdmin(input.id)),
    setAdmissionAssessmentWrittenScore: schoolAdminProcedure
      .input(z.object({
        id: idSchema,
        writtenScore: z.number().min(0).max(8).refine(value => Number.isInteger(value * 2), "Score must use half-point increments"),
      }))
      .mutation(({ ctx, input }) => {
        if (!ctx.user.email)
          throw new TRPCError({ code: "FORBIDDEN", message: "Administrator email is required" });
        return school.setAdmissionAssessmentWrittenScore(input.id, input.writtenScore, ctx.user.email);
      }),
    saveStudent: schoolAdminProcedure
      .input(z.object({ id: idSchema.optional(), student: studentSchema }))
      .mutation(({ input }) =>
        school.saveStudent(input.id, {
          ...input.student,
          guardianEmail: input.student.guardianEmail || null,
          dateOfBirth: input.student.dateOfBirth || null,
        })
      ),
    createClass: schoolAdminProcedure
      .input(classSchema)
      .mutation(({ input }) => school.createClass(input)),
    createDepartment: schoolAdminProcedure
      .input(departmentSchema)
      .mutation(({ input }) => school.createDepartment(input)),
    saveAttendance: schoolAdminProcedure
      .input(
        z.object({
          studentId: idSchema,
          date: validDate,
          status: attendanceStatusSchema.nullable(),
        })
      )
      .mutation(({ input }) => school.saveAttendance(input)),
    saveGrade: schoolAdminProcedure
      .input(z.object({ id: idSchema.optional(), grade: gradeSchema }))
      .mutation(({ input }) => school.saveGrade(input.id, input.grade)),
    deleteGrade: schoolAdminProcedure
      .input(z.object({ id: idSchema }))
      .mutation(({ input }) => school.deleteGrade(input.id)),
    createTeacherAssignment: schoolAdminProcedure
      .input(z.object({
        teacherEmail: z.string().email().max(320),
        classId: idSchema,
        subject: nonEmpty(160),
      }))
      .mutation(({ ctx, input }) => {
        if (!ctx.user.email) throw new TRPCError({ code: "FORBIDDEN", message: "Administrator email is required" });
        return school.createTeacherAssignment(input, ctx.user.email);
      }),
    deleteTeacherAssignment: schoolAdminProcedure
      .input(z.object({ id: idSchema }))
      .mutation(({ input }) => school.deleteTeacherAssignment(input.id)),
    saveAnnualOutcome: schoolAdminProcedure
      .input(z.object({
        studentId: idSchema,
        schoolYear: z.string().regex(/^\d{4}-\d{4}$/),
        outcome: z.enum(["admis", "maintenu", "admis_ailleurs", "maintenu_ailleurs"]),
      }))
      .mutation(({ ctx, input }) => {
        if (!ctx.user.email) throw new TRPCError({ code: "FORBIDDEN", message: "Administrator email is required" });
        return school.saveAnnualOutcome(input, ctx.user.email);
      }),
    createPayment: schoolAdminProcedure
      .input(z.object({ payment: paymentSchema }))
      .mutation(({ input }) => school.createPayment(input.payment)),
    createStaff: schoolAdminProcedure
      .input(z.object({ staff: staffSchema }))
      .mutation(({ input }) => school.createStaff(input.staff)),
    updateStaff: schoolAdminProcedure
      .input(z.object({ id: idSchema, staff: staffSchema }))
      .mutation(({ input }) => school.updateStaff(input.id, input.staff)),
    deleteStaff: schoolAdminProcedure
      .input(z.object({ id: idSchema }))
      .mutation(({ input }) => school.deleteStaff(input.id)),
  }),
  teacher: router({
    workspace: protectedProcedure.query(({ ctx }) => school.listTeacherWorkspace(ctx.user.email ?? "")),
    saveGrade: protectedProcedure
      .input(z.object({ grade: z.object({
        studentId: idSchema,
        subject: nonEmpty(160),
        score: z.number().int().min(0).max(10),
        maxScore: z.literal(10),
        term: nonEmpty(120),
        schoolYear: z.string().regex(/^\d{4}-\d{4}$/),
        date: validDate,
      }) }))
      .mutation(({ ctx, input }) => {
        if (!ctx.user.email) throw new TRPCError({ code: "FORBIDDEN", message: "Teacher email is required" });
        return school.saveTeacherGrade(ctx.user.email, input.grade);
      }),
  }),
  portal: router({
    getData: protectedProcedure.query(({ ctx }) => {
      if (!ctx.user.email)
        throw new TRPCError({
          code: "FORBIDDEN",
          message: "A linked OAuth email is required",
        });
      return school.getPortalData(ctx.user.email);
    }),
    submitFeedback: protectedProcedure
      .input(z.object({ body: z.string().trim().min(20).max(2000) }))
      .mutation(({ ctx, input }) => school.submitParentFeedback(ctx.user.email, input.body)),
  }),
});
