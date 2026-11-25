import { describe, expect, it } from "vitest";
import { admissionApplicationSchema, admissionAssessmentSubmissionSchema, getAdmissionAssessmentDurationMinutes, paymentSchema, requiresAdmissionAssessment } from "./schoolValidation";
import { getAdmissionAssessmentQuestions, getAdmissionAssessmentWrittenMaximum, scoreAdmissionAssessment } from "./admissionAssessmentBank";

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

  it("validates minimal bilingual admission submissions and normalizes guardian email", () => {
    const validApplication = {
      studentName: "Nadia Jean",
      requestedClass: "7e AF",
      guardianName: "Marie Jean",
      guardianEmail: "  PARENT@EXAMPLE.HT ",
      guardianPhone: "+509 36 27 82 71",
      privacyAcknowledged: true,
      website: "",
    };
    const parsed = admissionApplicationSchema.safeParse(validApplication);
    expect(parsed.success).toBe(true);
    if (parsed.success) expect(parsed.data.guardianEmail).toBe("parent@example.ht");
    expect(
      admissionApplicationSchema.safeParse({ ...validApplication, privacyAcknowledged: false }).success
    ).toBe(false);
    expect(
      admissionApplicationSchema.safeParse({ ...validApplication, requestedClass: "18e AF" }).success
    ).toBe(false);
    expect(
      admissionApplicationSchema.safeParse({ ...validApplication, guardianPhone: "call me" }).success
    ).toBe(false);
    expect(
      admissionApplicationSchema.safeParse({ ...validApplication, guardianEmail: "not-an-email" }).success
    ).toBe(false);
  });
});

describe("admission assessment validation and scoring", () => {
  it("requires an assessment only from 7e AF through NS4", () => {
    for (const grade of ["Kindergarten", "1e AF", "2e AF", "3e AF", "4e AF", "5e AF", "6e AF"])
      expect(requiresAdmissionAssessment(grade)).toBe(false);
    for (const grade of ["7e AF", "8e AF", "9e AF", "NS1", "NS2", "NS3", "NS4"])
      expect(requiresAdmissionAssessment(grade)).toBe(true);
  });

  it("keeps AF assessments at 30 minutes and gives NS1–NS4 90 minutes", () => {
    for (const grade of ["7e AF", "8e AF", "9e AF"])
      expect(getAdmissionAssessmentDurationMinutes(grade)).toBe(30);
    for (const grade of ["NS1", "NS2", "NS3", "NS4"])
      expect(getAdmissionAssessmentDurationMinutes(grade)).toBe(90);
    for (const grade of ["Kindergarten", "1e AF", "6e AF"])
      expect(getAdmissionAssessmentDurationMinutes(grade)).toBe(30);
  });

  it("preserves 20-question legacy banks while selecting the approved 50-question NS banks for new attempts", () => {
    const expected: Record<string, Partial<Record<"mcq" | "short" | "long", number>>> = {
      Rezònman: { mcq: 10 },
      Refleksyon: { long: 15 },
      Matematik: { long: 5 },
      Anglè: { short: 3 },
      Panyòl: { short: 2 },
      Bib: { short: 10 },
      Kreyòl: { short: 3 },
      Franse: { short: 2 },
    };
    for (const grade of ["NS1", "NS2", "NS3", "NS4"]) {
      expect(getAdmissionAssessmentQuestions(grade, 30)).toHaveLength(20);
      const questions = getAdmissionAssessmentQuestions(grade, 90);
      expect(questions).toHaveLength(50);
      expect(questions.filter(question => question.type === "mcq")).toHaveLength(10);
      expect(questions.filter(question => question.type === "short")).toHaveLength(20);
      expect(questions.filter(question => question.type === "long")).toHaveLength(20);
      for (const [subject, counts] of Object.entries(expected)) {
        for (const type of ["mcq", "short", "long"] as const) {
          const count = questions.filter(question => question.subject === subject && question.type === type).length;
          expect(count).toBe(counts[type] ?? 0);
        }
      }
      const newAttemptAnswers = questions.map(question => ({
        questionId: question.id,
        value: question.type === "mcq" ? question.correctIndex : "Written answer",
      }));
      expect(scoreAdmissionAssessment(grade, newAttemptAnswers, 90)).toBe(10);
      expect(getAdmissionAssessmentWrittenMaximum(grade, 90)).toBe(60);
    }
    expect(getAdmissionAssessmentQuestions("7e AF")).toHaveLength(20);
  });

  it("increases the average NS question-prompt length progressively from NS1 through NS4", () => {
    const meanLength = (grade: string) => {
      const questions = getAdmissionAssessmentQuestions(grade, 90);
      return questions.reduce((total, question) => total + question.prompt.length, 0) / questions.length;
    };
    expect(meanLength("NS1")).toBeLessThan(meanLength("NS2"));
    expect(meanLength("NS2")).toBeLessThan(meanLength("NS3"));
    expect(meanLength("NS3")).toBeLessThan(meanLength("NS4"));
  });

  it("accepts 20–50 submitted answers to preserve old attempts and support new NS tests", () => {
    const makeAnswers = (count: number) => Array.from({ length: count }, (_, index) => ({
      questionId: `question-${index}`,
      value: null,
    }));
    expect(admissionAssessmentSubmissionSchema.safeParse({ token: "A".repeat(43), answers: makeAnswers(20) }).success).toBe(true);
    expect(admissionAssessmentSubmissionSchema.safeParse({ token: "A".repeat(43), answers: makeAnswers(50) }).success).toBe(true);
    expect(admissionAssessmentSubmissionSchema.safeParse({ token: "A".repeat(43), answers: makeAnswers(19) }).success).toBe(false);
    expect(admissionAssessmentSubmissionSchema.safeParse({ token: "A".repeat(43), answers: makeAnswers(51) }).success).toBe(false);
  });

  it("accepts null for unanswered questions and counts them as zero without exposing a score to the applicant", () => {
    const questions = getAdmissionAssessmentQuestions("NS1");
    const answers = questions.map(question => ({ questionId: question.id, value: null }));
    expect(admissionAssessmentSubmissionSchema.safeParse({ token: "A".repeat(43), answers }).success).toBe(true);
    expect(scoreAdmissionAssessment("NS1", answers)).toBe(0);
  });

  it("scores only correct multiple-choice responses and leaves written responses for manual review", () => {
    const questions = getAdmissionAssessmentQuestions("NS2");
    const answers = questions.map(question => ({
      questionId: question.id,
      value: question.type === "mcq" ? question.correctIndex : "written response",
    }));
    expect(scoreAdmissionAssessment("NS2", answers)).toBe(14);
  });

  it("rejects duplicate IDs, missing questions, and out-of-range choices", () => {
    const questions = getAdmissionAssessmentQuestions("7e AF");
    const answers = questions.map(question => ({ questionId: question.id, value: question.correctIndex }));
    expect(() => scoreAdmissionAssessment("7e AF", [...answers.slice(0, 19), answers[0]!])).toThrow();
    expect(() => scoreAdmissionAssessment("7e AF", answers.map((answer, index) => index === 0 ? { ...answer, value: 9 } : answer))).toThrow();
  });
});
