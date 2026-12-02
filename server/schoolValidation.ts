import { z } from "zod";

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

/** Physical receipt entries only; online payment methods are intentionally excluded. */
export const paymentSchema = z.object({
  studentId: z.string().min(1).max(36),
  amount: z.number().int().positive().max(2_000_000_000),
  paidOn: validDate,
  method: z.enum(["Lekòl (fich fizik)", "Bank (fich fizik)" ]),
  reference: z.string().trim().min(1).max(160),
});

export const admissionClassOptions = [
  "Kindergarten",
  "1e AF",
  "2e AF",
  "3e AF",
  "4e AF",
  "5e AF",
  "6e AF",
  "7e AF",
  "8e AF",
  "9e AF",
  "NS1",
  "NS2",
  "NS3",
  "NS4",
] as const;

export const admissionAssessmentClassOptions = [
  "7e AF",
  "8e AF",
  "9e AF",
  "NS1",
  "NS2",
  "NS3",
  "NS4",
] as const;

export function requiresAdmissionAssessment(grade: string) {
  return (admissionAssessmentClassOptions as readonly string[]).includes(grade);
}

export function getAdmissionAssessmentDurationMinutes(grade: string) {
  return ["NS1", "NS2", "NS3", "NS4"].includes(grade) ? 90 : 30;
}

export const admissionAssessmentSubmissionGraceMs = 15_000;

export function isAdmissionAssessmentSubmissionWithinGrace(expiresAt: Date, submittedAt = Date.now()) {
  return submittedAt <= expiresAt.getTime() + admissionAssessmentSubmissionGraceMs;
}

export function getPublicAdmissionAssessmentScore(input: {
  autoScore: number | null;
  finalScore: number | null;
  autoMaximum: number;
  writtenMaximum: number;
}) {
  return {
    score: input.finalScore ?? (input.writtenMaximum === 0 ? input.autoScore : null),
    autoScore: input.autoScore,
    autoMaximum: input.autoMaximum,
    writtenMaximum: input.writtenMaximum,
    maxScore: input.autoMaximum + input.writtenMaximum,
    writtenPending: input.writtenMaximum > 0 && input.finalScore === null,
  };
}

export const admissionApplicationSchema = z.object({
  studentName: z.string().trim().min(2).max(200),
  requestedClass: z.enum(admissionClassOptions),
  guardianName: z.string().trim().min(2).max(200),
  guardianEmail: z.string().trim().email().max(320).transform(value => value.toLowerCase()),
  guardianPhone: z
    .string()
    .trim()
    .min(7)
    .max(48)
    .regex(/^[0-9+().\-\s]+$/),
  privacyAcknowledged: z.literal(true),
  website: z.string().max(160).optional().default(""),
});

export const admissionApplicationStatusSchema = z.enum([
  "pending",
  "approved",
  "rejected",
]);

export const admissionAssessmentTokenSchema = z
  .string()
  .regex(/^[A-Za-z0-9_-]{43}$/);

export const admissionAssessmentSubmissionSchema = z.object({
  token: admissionAssessmentTokenSchema,
  answers: z.array(z.object({
    questionId: z.string().min(1).max(32),
    value: z.union([
      z.number().int().min(0).max(3),
      z.string().max(5000),
      z.null(),
    ]),
  })).min(1).max(100),
});
