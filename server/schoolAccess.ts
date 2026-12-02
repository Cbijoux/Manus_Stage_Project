import type { User } from "../drizzle/schema";

/** School administration is restricted to the two email addresses authorized by CEBB. */
export const SCHOOL_ADMIN_EMAILS = [
  "bijouxroosevelt0@gmail.com",
  "bijouxchrisling63@gmail.com",
] as const;
const normalizedSchoolAdminEmails = new Set(
  SCHOOL_ADMIN_EMAILS.map(email => email.toLowerCase())
);

/** Normalize addresses for exact account linkage without relying on database collation. */
export function normalizeSchoolEmail(
  email: string | null | undefined
): string | undefined {
  if (typeof email !== "string") return undefined;
  const normalized = email.trim().toLowerCase();
  return normalized.length > 0 ? normalized : undefined;
}

export function hasSchoolAdminAccess(
  user: Pick<User, "email"> | null | undefined
): boolean {
  const email = normalizeSchoolEmail(user?.email);
  return email ? normalizedSchoolAdminEmails.has(email) : false;
}

/** A photo is public only after explicit consent confirmation and admin approval. */
export function isPublicGalleryPhoto(photo: {
  status: string;
  consentConfirmed: boolean;
}): boolean {
  return photo.status === "approved" && photo.consentConfirmed;
}

/** Email linkage is exact after trimming and case-normalizing the address. */
export function exactEmailMatch(
  authenticatedEmail: string | null | undefined,
  recordEmail: string | null | undefined
): boolean {
  const authenticated = normalizeSchoolEmail(authenticatedEmail);
  const record = normalizeSchoolEmail(recordEmail);
  return Boolean(authenticated && record && authenticated === record);
}

/** Keep an approval only while the exact, normalized address remains unchanged. */
export function emailVerificationSurvivesChange(
  previousEmail: string | null | undefined,
  nextEmail: string | null | undefined,
  wasVerified: boolean
): boolean {
  const previous = normalizeSchoolEmail(previousEmail);
  const next = normalizeSchoolEmail(nextEmail);
  return Boolean(wasVerified && previous && next && previous === next);
}

export type PortalRole = "parent" | "student" | "none" | "ambiguous";

/** A shared address may link to siblings as a parent, but never to multiple roles/students. */
export function resolvePortalRole(
  parentRecordCount: number,
  studentRecordCount: number
): PortalRole {
  if (parentRecordCount > 0 && studentRecordCount > 0) return "ambiguous";
  if (studentRecordCount > 1) return "ambiguous";
  if (parentRecordCount > 0) return "parent";
  if (studentRecordCount === 1) return "student";
  return "none";
}

export type ClassGender = "female" | "male" | "unspecified";
export type ClassSummary = {
  classId: string;
  name: string;
  studentCount: number;
  femaleCount: number;
  maleCount: number;
  unspecifiedGenderCount: number;
};

export function summarizeClass(
  classId: string,
  name: string,
  genders: readonly ClassGender[]
): ClassSummary {
  const summary: ClassSummary = {
    classId,
    name,
    studentCount: genders.length,
    femaleCount: 0,
    maleCount: 0,
    unspecifiedGenderCount: 0,
  };
  for (const gender of genders) {
    if (gender === "female") summary.femaleCount += 1;
    else if (gender === "male") summary.maleCount += 1;
    else summary.unspecifiedGenderCount += 1;
  }
  return summary;
}
