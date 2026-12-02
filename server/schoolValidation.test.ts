import { describe, expect, it } from "vitest";
import { admissionApplicationSchema, admissionAssessmentSubmissionSchema, getAdmissionAssessmentDurationMinutes, getPublicAdmissionAssessmentScore, isAdmissionAssessmentSubmissionWithinGrace, admissionAssessmentSubmissionGraceMs, paymentSchema, requiresAdmissionAssessment } from "./schoolValidation";
import { getAdmissionAssessmentQuestions, getAdmissionAssessmentWrittenMaximum, scoreAdmissionAssessment } from "./admissionAssessmentBank";
import {
  ADMISSION_ASSESSMENT_SUBJECTS,
  admissionAssessmentQuestionBank,
  getAdmissionAssessmentQuestionPool,
  getAdmissionAssessmentQuestionsByIds,
  getDefaultAdmissionAssessmentQuestionIds,
  scoreAdmissionMCQAssessment,
} from "./admissionAssessmentQuestionBank";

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

  it("allows a short network-only submission grace without changing the assessment timer", () => {
    const expiresAt = new Date(1_000_000);
    expect(isAdmissionAssessmentSubmissionWithinGrace(expiresAt, expiresAt.getTime())).toBe(true);
    expect(isAdmissionAssessmentSubmissionWithinGrace(expiresAt, expiresAt.getTime() + admissionAssessmentSubmissionGraceMs)).toBe(true);
    expect(isAdmissionAssessmentSubmissionWithinGrace(expiresAt, expiresAt.getTime() + admissionAssessmentSubmissionGraceMs + 1)).toBe(false);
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

  it("accepts submitted answer counts matching configured QCM sets while preserving legacy ranges", () => {
    const makeAnswers = (count: number) => Array.from({ length: count }, (_, index) => ({
      questionId: `question-${index}`,
      value: null,
    }));
    expect(admissionAssessmentSubmissionSchema.safeParse({ token: "A".repeat(43), answers: makeAnswers(1) }).success).toBe(true);
    expect(admissionAssessmentSubmissionSchema.safeParse({ token: "A".repeat(43), answers: makeAnswers(20) }).success).toBe(true);
    expect(admissionAssessmentSubmissionSchema.safeParse({ token: "A".repeat(43), answers: makeAnswers(50) }).success).toBe(true);
    expect(admissionAssessmentSubmissionSchema.safeParse({ token: "A".repeat(43), answers: makeAnswers(100) }).success).toBe(true);
    expect(admissionAssessmentSubmissionSchema.safeParse({ token: "A".repeat(43), answers: makeAnswers(0) }).success).toBe(false);
    expect(admissionAssessmentSubmissionSchema.safeParse({ token: "A".repeat(43), answers: makeAnswers(101) }).success).toBe(false);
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


describe("CEBB configurable admission question bank", () => {
  it("contains 200 unique French QCM questions with 40 per subject and 20 per subject-band", () => {
    expect(admissionAssessmentQuestionBank).toHaveLength(200);
    expect(new Set(admissionAssessmentQuestionBank.map(question => question.id)).size).toBe(200);
    for (const subject of ADMISSION_ASSESSMENT_SUBJECTS) {
      const subjectQuestions = admissionAssessmentQuestionBank.filter(question => question.subject === subject);
      expect(subjectQuestions).toHaveLength(40);
      expect(subjectQuestions.filter(question => question.gradeBand === "7e–9e AF")).toHaveLength(20);
      expect(subjectQuestions.filter(question => question.gradeBand === "NS1–NS4")).toHaveLength(20);
    }
    for (const question of admissionAssessmentQuestionBank) {
      expect(question.language).toBe("fr");
      expect(question.choices).toHaveLength(4);
      expect(question.correctIndex).toBeGreaterThanOrEqual(0);
      expect(question.correctIndex).toBeLessThan(4);
    }
  });

  it("uses 20/30-minute AF and 50/90-minute NS initial sets, balanced across five subjects", () => {
    for (const grade of ["7e AF", "8e AF", "9e AF"]) {
      const ids = getDefaultAdmissionAssessmentQuestionIds(grade);
      expect(ids).toHaveLength(20);
      expect(getAdmissionAssessmentQuestionsByIds(ids, grade)).toHaveLength(20);
    }
    for (const grade of ["NS1", "NS2", "NS3", "NS4"]) {
      const ids = getDefaultAdmissionAssessmentQuestionIds(grade);
      expect(ids).toHaveLength(50);
      expect(getAdmissionAssessmentQuestionsByIds(ids, grade)).toHaveLength(50);
    }
    expect(() => getAdmissionAssessmentQuestionPool("6e AF")).toThrow();
  });

  it("scores only the selected answers on the server and rejects invalid snapshots", () => {
    const ids = getDefaultAdmissionAssessmentQuestionIds("7e AF");
    const questions = getAdmissionAssessmentQuestionsByIds(ids, "7e AF");
    const answers = questions.map(question => ({ questionId: question.id, value: question.correctIndex }));
    expect(scoreAdmissionMCQAssessment(questions, answers)).toBe(20);
    expect(scoreAdmissionMCQAssessment(questions, answers.map(answer => ({ ...answer, value: null })))).toBe(0);
    expect(() => getAdmissionAssessmentQuestionsByIds([ids[0]!, ids[0]!], "7e AF")).toThrow();
    expect(() => getAdmissionAssessmentQuestionsByIds(["SCI-021"], "7e AF")).toThrow();
    expect(() => scoreAdmissionMCQAssessment(questions, answers.slice(1))).toThrow();
  });

  it("returns the candidate's own QCM score immediately without answer-key data", () => {
    expect(getPublicAdmissionAssessmentScore({
      autoScore: 18,
      finalScore: 18,
      autoMaximum: 20,
      writtenMaximum: 0,
    })).toEqual({
      score: 18,
      autoScore: 18,
      autoMaximum: 20,
      writtenMaximum: 0,
      maxScore: 20,
      writtenPending: false,
    });
  });

  it("shows only the auto-corrected subtotal while legacy written answers await review", () => {
    expect(getPublicAdmissionAssessmentScore({
      autoScore: 14,
      finalScore: null,
      autoMaximum: 20,
      writtenMaximum: 30,
    })).toEqual({
      score: null,
      autoScore: 14,
      autoMaximum: 20,
      writtenMaximum: 30,
      maxScore: 50,
      writtenPending: true,
    });
  });
});
