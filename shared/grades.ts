export const BASIC_SUBJECTS = [
  "Français",
  "Créole",
  "Sciences expérimentales",
  "Sciences sociales",
  "Mathématiques",
  "Dessin",
  "Musique",
  "Bible",
] as const;

export const SECONDARY_SUBJECTS = [
  "Philosophie",
  "Littérature française",
  "Littérature haïtienne",
  "Suite",
  "Complexe",
  "Algèbre",
  "Géométrie",
  "Trigonométrie",
  "Histoire",
  "Géographie",
  "Connaissance générale",
  "Créole",
  "EPS",
  "ETAP",
  "EEA",
  "Analyse combinatoire",
  "Biologie",
  "Géologie",
  "Physique",
  "Chimie",
  "Anglais",
  "Espagnol",
  "Bible",
  "Conduite",
] as const;

export type AcademicSubject = (typeof BASIC_SUBJECTS)[number] | (typeof SECONDARY_SUBJECTS)[number];
export type AnnualOutcome = "admis" | "maintenu" | "admis_ailleurs" | "maintenu_ailleurs";
export const ANNUAL_OUTCOMES: readonly AnnualOutcome[] = ["admis", "maintenu", "admis_ailleurs", "maintenu_ailleurs"];
export const SCHOOL_TERMS = ["1e Trimès", "2e Trimès", "3e Trimès", "4e Trimès"] as const;

const normalizeClassName = (value: string) => value
  .normalize("NFD")
  .replace(/[\u0300-\u036f]/g, "")
  .toUpperCase()
  .replace(/\s+/g, " ")
  .trim();

/** Determine available subjects from the level prefix, allowing section suffixes. */
export function subjectsForClassName(className: string): readonly AcademicSubject[] {
  const normalized = normalizeClassName(className);
  const ns = normalized.match(/^NS\s*([1-4])(?:\b|$)/);
  if (ns) return SECONDARY_SUBJECTS;
  const af = normalized.match(/^([1-9])(?:ER|RE|E|EME)?\s*(?:AF|AN(?:NEE)?)(?:\b|$)/);
  if (!af) return [];
  const level = Number(af[1]);
  if (level >= 1 && level <= 6) return BASIC_SUBJECTS;
  if (level >= 7 && level <= 9) return SECONDARY_SUBJECTS;
  return [];
}

export function normalizeGradeToTen(score: number, maxScore = 100): number {
  if (!Number.isFinite(score) || !Number.isFinite(maxScore) || maxScore <= 0 || score < 0 || score > maxScore) {
    throw new Error("Invalid grade or maximum score");
  }
  return (score / maxScore) * 10;
}

export function average(values: readonly number[]): number | null {
  if (values.length === 0) return null;
  return values.reduce((sum, value) => sum + value, 0) / values.length;
}

export type GradeForAverage = { subject: string; score: number; maxScore?: number; schoolYear?: string };

/** Average evaluations within subjects, then weight each academic subject equally. */
export function calculateTermAverages(grades: readonly GradeForAverage[]) {
  const bySubject = new Map<string, number[]>();
  for (const grade of grades) {
    if (grade.subject.trim().toLocaleLowerCase() === "conduite") continue;
    const normalized = normalizeGradeToTen(grade.score, grade.maxScore ?? 100);
    const values = bySubject.get(grade.subject) ?? [];
    values.push(normalized);
    bySubject.set(grade.subject, values);
  }
  const subjectAverages = Object.fromEntries(
    [...bySubject.entries()].map(([subject, values]) => [subject, average(values)!]),
  );
  const termAverage = average(Object.values(subjectAverages));
  return { subjectAverages, termAverage };
}

/** Require a saved academic result in each term, then convert the 0–10 yearly mean to /20. */
export function calculateAnnualAverage(grades: readonly (GradeForAverage & { term: string })[], schoolYear?: string): number | null {
  const yearGrades = schoolYear === undefined ? grades : grades.filter(grade => grade.schoolYear === schoolYear);
  const termAverages = SCHOOL_TERMS.map(term => calculateTermAverages(yearGrades.filter(grade => grade.term === term)).termAverage);
  if (termAverages.some(value => value === null)) return null;
  return (average(termAverages as number[]) ?? 0) * 2;
}
