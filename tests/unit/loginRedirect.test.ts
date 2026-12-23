import { beforeEach, describe, expect, it, vi } from "vitest";
import { loginAction } from "@/services/auth/login.action";
import { socialLoginAction } from "@/services/auth/socialLogin.action";

const nav = vi.hoisted(() => ({ redirect: vi.fn(), setCookie: vi.fn() }));
vi.mock("next/navigation", () => ({ redirect: nav.redirect }));
vi.mock("next/headers", () => ({
  cookies: async () => ({ get: () => undefined, set: nav.setCookie }),
  headers: async () => new Headers(),
}));

const START = { success: false, message: "", errors: null };
const form = (redirect: string) => {
  const data = new FormData();
  for (const [name, value] of Object.entries({ login: "01712345678", password: "secret", redirect })) data.set(name, value);
  return data;
};

describe("where a customer lands after login", () => {
  beforeEach(() => {
    nav.redirect.mockReset();
    nav.setCookie.mockReset();
    vi.stubGlobal("fetch", vi.fn(async () => Response.json({ data: { access_token: "abc" } })));
  });

  it("password: returns to the page they came from", async () => {
    await loginAction(START, form("/checkout"));
    expect(nav.redirect).toHaveBeenCalledExactlyOnceWith("/checkout");
    expect(nav.setCookie).toHaveBeenCalledWith("auth_token", "abc", expect.objectContaining({ httpOnly: true }));
  });

  it("password: never leaves the shop", async () => {
    await loginAction(START, form("//evil.com"));
    expect(nav.redirect).toHaveBeenCalledExactlyOnceWith("/");
  });

  it("social: never leaves the shop", async () => {
    expect(await socialLoginAction("google", "token", "", "/checkout")).toMatchObject({ redirectTo: "/checkout" });
    expect(await socialLoginAction("google", "token", "", "/\\evil.com")).toMatchObject({ redirectTo: "/" });
  });
});
