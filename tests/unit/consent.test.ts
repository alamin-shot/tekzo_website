import { beforeEach, describe, expect, it, vi } from "vitest";
import { clearTagCookies, readConsent, saveConsent } from "@/tracking/consent";

const DAY = 24 * 60 * 60 * 1000;
let stored: Map<string, string>;

beforeEach(() => {
  stored = new Map();
  vi.stubGlobal("localStorage", { getItem: (key: string) => stored.get(key) ?? null, setItem: (key: string, value: string) => stored.set(key, value) });
});

describe("cookie consent", () => {
  it("remembers either answer, and has none at first", () => {
    expect(readConsent()).toBeNull();
    for (const answer of ["accepted", "declined"] as const) {
      saveConsent(answer);
      expect(readConsent()).toBe(answer);
    }
  });
  it("asks again after 180 days, and never reads a broken value as a yes", () => {
    stored.set("cookie_consent", `accepted:${Date.now() - 179 * DAY}`);
    expect(readConsent()).toBe("accepted");
    for (const value of [`accepted:${Date.now() - 181 * DAY}`, "accepted", "accepted:x", "yes:1", ""]) {
      stored.set("cookie_consent", value);
      expect(readConsent()).toBeNull();
    }
  });
  it("counts blocked storage as no answer", () => {
    vi.stubGlobal("localStorage", { getItem: () => { throw new Error("blocked"); }, setItem: () => { throw new Error("blocked"); } });
    expect(() => saveConsent("accepted")).not.toThrow();
    expect(readConsent()).toBeNull();
  });
  it("removes the tags' cookies on every domain they may use, and no others", () => {
    const written: string[] = [];
    vi.stubGlobal("window", { location: { hostname: "www.shop.test" } });
    vi.stubGlobal("document", { get cookie() { return "has_auth=1; _fbp=a; _ga=b; _ga_ABC=c; _gcl_aw=d; _ttp=e; _clck=f; my_ga=g"; }, set cookie(value: string) { written.push(value); } });
    clearTagCookies();
    expect(new Set(written.map((cookie) => cookie.split("=")[0]))).toEqual(new Set(["_fbp", "_ga", "_ga_ABC", "_gcl_aw", "_ttp", "_clck"]));
    expect(written).toContain("_fbp=; Max-Age=0; path=/; domain=.shop.test");
    expect(written).toContain("_fbp=; Max-Age=0; path=/");
  });
});
