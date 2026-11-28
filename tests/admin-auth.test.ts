import { afterEach, describe, expect, it } from "vitest";
import { isAdminEmail } from "@/lib/admin-auth";

describe("admin allowlist", () => {
  afterEach(() => {
    delete process.env.ADMIN_EMAILS;
  });

  it("admits only the configured admin address, case-insensitively", () => {
    expect(isAdminEmail("admin@proincite.com")).toBe(true);
    expect(isAdminEmail("  Admin@Proincite.com ")).toBe(true);
    expect(isAdminEmail("someone@example.com")).toBe(false);
    expect(isAdminEmail(undefined)).toBe(false);
    expect(isAdminEmail("")).toBe(false);
  });

  it("honours ADMIN_EMAILS when set", () => {
    process.env.ADMIN_EMAILS = "ops@proincite.com, admin@proincite.com";
    expect(isAdminEmail("ops@proincite.com")).toBe(true);
    expect(isAdminEmail("other@proincite.com")).toBe(false);
  });
});
