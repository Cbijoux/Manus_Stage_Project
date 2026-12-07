import { describe, expect, it } from "vitest";
import { BASIC_SUBJECTS, SECONDARY_SUBJECTS, calculateAnnualAverage, calculateTermAverages, normalizeGradeToTen, subjectsForClassName } from "./grades";

describe("grade subjects by class", () => {
  it("returns the basic subjects for 1e–6e AF sections", () => {
    expect(subjectsForClassName("1re AF - A")).toEqual(BASIC_SUBJECTS);
    expect(subjectsForClassName("6e AF")).toEqual(BASIC_SUBJECTS);
  });

  it("returns secondary subjects for 7e AF through NS4", () => {
    expect(subjectsForClassName("7e AF")).toEqual(SECONDARY_SUBJECTS);
    expect(subjectsForClassName("NS4")).toEqual(SECONDARY_SUBJECTS);
  });

  it("does not invent a list for unsupported levels", () => {
    expect(subjectsForClassName("Kindergarten - Petit")).toEqual([]);
  });
});

describe("grade scale and trimester averages", () => {
  it("normalizes old grades out of 100 to the 10-point scale", () => {
    expect(normalizeGradeToTen(80, 100)).toBe(8);
    expect(normalizeGradeToTen(8, 10)).toBe(8);
  });

  it("averages evaluations by subject and weights subjects equally, excluding conduct", () => {
    const result = calculateTermAverages([
      { subject: "Mathématiques", score: 8, maxScore: 10 },
      { subject: "Mathématiques", score: 6, maxScore: 10 },
      { subject: "Français", score: 70, maxScore: 100 },
      { subject: "Conduite", score: 0, maxScore: 10 },
    ]);
    expect(result.subjectAverages).toEqual({ Mathématiques: 7, Français: 7 });
    expect(result.termAverage).toBe(7);
  });

  it("returns no average when no academic grades are recorded", () => {
    expect(calculateTermAverages([{ subject: "Conduite", score: 9, maxScore: 10 }]).termAverage).toBeNull();
  });

  it("calculates the annual average on 20 from all four trimester averages", () => {
    const grades = ["1e Trimès", "2e Trimès", "3e Trimès", "4e Trimès"].map((term, index) => ({ subject: "Mathématiques", score: 6 + index, maxScore: 10, term }));
    expect(calculateAnnualAverage(grades)).toBe(15);
    expect(calculateAnnualAverage(grades.slice(0, 3))).toBeNull();
  });

  it("does not combine trimester results across school years", () => {
    const grades = ["1e Trimès", "2e Trimès", "3e Trimès", "4e Trimès"].flatMap((term, index) => [
      { subject: "Mathématiques", score: 8, maxScore: 10, term, schoolYear: "2025-2026" },
      ...(index < 3 ? [{ subject: "Mathématiques", score: 5, maxScore: 10, term, schoolYear: "2026-2027" }] : []),
    ]);
    expect(calculateAnnualAverage(grades, "2025-2026")).toBe(16);
    expect(calculateAnnualAverage(grades, "2026-2027")).toBeNull();
  });
});
