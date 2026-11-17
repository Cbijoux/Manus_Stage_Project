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
  method: z.enum(["Lekòl (fich fizik)", "Bank (fich fizik)"]),
  reference: z.string().trim().min(1).max(160),
});
