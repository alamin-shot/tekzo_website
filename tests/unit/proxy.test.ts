import { NextRequest } from "next/server";
import { describe, expect, it, vi } from "vitest";
import { proxy } from "@/proxy";

const visit = (path: string, signedIn = true) =>
  proxy(new NextRequest(`http://shop.test${path}`, { headers: signedIn ? { cookie: "auth_token=t; has_auth=1" } : {} }));
const apiAnswers = (status: number) => vi.stubGlobal("fetch", vi.fn(async () => new Response("{}", { status })));

describe("dashboard login check", () => {
  it("sends a visitor to login and remembers the page, including its filters", async () => {
    const response = await visit("/dashboard/all-orders?page=2", false);
    const target = new URL(response.headers.get("location") ?? "");
    expect(target.pathname).toBe("/login");
    expect(target.searchParams.get("redirect")).toBe("/dashboard/all-orders?page=2");
  });

  it("signs the customer out when the API rejects the login", async () => {
    apiAnswers(401);
    const response = await visit("/dashboard/all-orders");
    expect(response.headers.get("location")).toContain("/login?redirect=");
    expect(response.cookies.get("auth_token")?.value).toBe("");
  });

  it.each([200, 429, 500, 503])("keeps the customer signed in when the API answers %i", async (status) => {
    apiAnswers(status);
    expect((await visit("/dashboard/all-orders")).headers.get("location")).toBeNull();
  });

  it("keeps the customer signed in when the API can't be reached", async () => {
    vi.stubGlobal("fetch", vi.fn(async () => Promise.reject(new TypeError("fetch failed"))));
    const response = await visit("/dashboard/all-orders");
    expect(response.headers.get("location")).toBeNull();
    expect(response.headers.get("set-cookie")).toBeNull();
  });
});
