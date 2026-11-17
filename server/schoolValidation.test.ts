import { describe, expect, it } from "vitest";
import { paymentSchema } from "./schoolValidation";

const validPayment = {
  studentId: "student-123",
  amount: 5000,
  paidOn: "2026-11-17",
  method: "Lekòl (fich fizik)",
  reference: "CEBB-REC-2026-014",
};

describe("school payment validation", () => {
  it("accepts only verified physical school or bank receipt entries", () => {
    expect(paymentSchema.safeParse(validPayment).success).toBe(true);
    expect(
      paymentSchema.safeParse({ ...validPayment, method: "Bank (fich fizik)" })
        .success
    ).toBe(true);
    for (const method of ["Lajan kach", "MonCash", "Kat kredi", "Online"]) {
      expect(paymentSchema.safeParse({ ...validPayment, method }).success).toBe(
        false
      );
    }
  });

  it("requires a non-empty receipt reference and valid positive whole amount", () => {
    expect(paymentSchema.safeParse({ ...validPayment, reference: "   " }).success).toBe(
      false
    );
    expect(paymentSchema.safeParse({ ...validPayment, reference: "" }).success).toBe(
      false
    );
    expect(paymentSchema.safeParse({ ...validPayment, amount: 0 }).success).toBe(
      false
    );
    expect(paymentSchema.safeParse({ ...validPayment, amount: 12.5 }).success).toBe(
      false
    );
    expect(paymentSchema.safeParse({ ...validPayment, paidOn: "2026-02-30" }).success).toBe(
      false
    );
  });
});
