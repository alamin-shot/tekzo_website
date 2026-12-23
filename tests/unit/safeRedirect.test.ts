import { describe, expect, it } from "vitest";
import { safeRedirectPath } from "@/lib/safeRedirect";

describe("safeRedirectPath", () => {
  it.each(["/", "/checkout", "/dashboard/order-status/5?tab=items#top", "/search?next=//x.com"])("keeps %s", (path) => {
    expect(safeRedirectPath(path)).toBe(path);
  });

  it.each([
    "//evil.com", "/\\evil.com", "\\\\evil.com", "/\t/evil.com", "/\n/evil.com", "/.//evil.com",
    "https://evil.com", "javascript:alert(1)", "evil.com", "",
  ])("rejects %j", (path) => {
    expect(safeRedirectPath(path)).toBe("/");
  });

  it("rejects values that are not text", () => {
    expect(safeRedirectPath(null)).toBe("/");
    expect(safeRedirectPath(["/checkout"], "/login")).toBe("/login");
  });
});
