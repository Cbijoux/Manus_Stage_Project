import { describe, expect, it } from "vitest";
import {
  emailVerificationSurvivesChange,
  exactEmailMatch,
  hasSchoolAdminAccess,
  isPublicGalleryPhoto,
  resolvePortalRole,
  summarizeClass,
} from "./schoolAccess";

describe("school access boundaries", () => {
  it("allows both configured school administrators regardless of users.role", () => {
    expect(
      hasSchoolAdminAccess({ email: " BijouxRoosevelt0@gmail.com " } as never)
    ).toBe(true);
    expect(
      hasSchoolAdminAccess({ email: " BijouxChrisling63@gmail.com " } as never)
    ).toBe(true);
    expect(hasSchoolAdminAccess({ email: "other@example.com" } as never)).toBe(
      false
    );
    expect(hasSchoolAdminAccess({ email: null } as never)).toBe(false);
    expect(hasSchoolAdminAccess(null)).toBe(false);
  });

  it("exposes only consent-confirmed photos approved by an administrator", () => {
    expect(
      isPublicGalleryPhoto({ status: "approved", consentConfirmed: true })
    ).toBe(true);
    expect(
      isPublicGalleryPhoto({ status: "pending", consentConfirmed: true })
    ).toBe(false);
    expect(
      isPublicGalleryPhoto({ status: "approved", consentConfirmed: false })
    ).toBe(false);
    expect(
      isPublicGalleryPhoto({ status: "hidden", consentConfirmed: true })
    ).toBe(false);
  });

  it("matches only the same normalized email address", () => {
    expect(exactEmailMatch("parent@example.com", "parent@example.com")).toBe(
      true
    );
    expect(exactEmailMatch(" Parent@Example.com ", "parent@example.com")).toBe(
      true
    );
    expect(exactEmailMatch("different@example.com", "parent@example.com")).toBe(
      false
    );
    expect(exactEmailMatch("unlinked@example.com", null)).toBe(false);
    expect(exactEmailMatch(null, "student@example.com")).toBe(false);
  });

  it("removes email approval when the linked address changes", () => {
    expect(
      emailVerificationSurvivesChange(
        "Parent@example.com",
        " parent@example.com ",
        true
      )
    ).toBe(true);
    expect(
      emailVerificationSurvivesChange(
        "parent@example.com",
        "new-parent@example.com",
        true
      )
    ).toBe(false);
    expect(emailVerificationSurvivesChange("parent@example.com", "", true)).toBe(
      false
    );
    expect(
      emailVerificationSurvivesChange(
        "parent@example.com",
        "parent@example.com",
        false
      )
    ).toBe(false);
  });

  it("allows sibling records for a parent but rejects cross-role or duplicate student links", () => {
    expect(resolvePortalRole(2, 0)).toBe("parent");
    expect(resolvePortalRole(0, 1)).toBe("student");
    expect(resolvePortalRole(0, 0)).toBe("none");
    expect(resolvePortalRole(1, 1)).toBe("ambiguous");
    expect(resolvePortalRole(0, 2)).toBe("ambiguous");
  });

  it("returns only class headcount and gender aggregate counts", () => {
    const result = summarizeClass("class-id", "NS1", [
      "female",
      "male",
      "female",
      "unspecified",
    ]);
    expect(result).toEqual({
      classId: "class-id",
      name: "NS1",
      studentCount: 4,
      femaleCount: 2,
      maleCount: 1,
      unspecifiedGenderCount: 1,
    });
    expect(result).not.toHaveProperty("students");
    expect(result).not.toHaveProperty("names");
  });
});
