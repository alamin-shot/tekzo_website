import { test as base, expect, type Page } from "@playwright/test";

const API = "http://localhost:4100";
type ApiMode = { orders?: "ok" | "broken"; down?: boolean; banner?: string; gone?: string; points?: { earned_points: number; points_credited?: boolean }; elite?: boolean };
type ApiCall = { method: string; path: string; body: Record<string, unknown> };

export const setApi = async (mode: ApiMode = {}): Promise<void> => {
  await fetch(`${API}/__mode`, { method: "POST", body: JSON.stringify(mode) });
};

export const callsTo = async (path: string): Promise<ApiCall[]> => {
  const calls: ApiCall[] = await (await fetch(`${API}/__calls`)).json();
  return calls.filter((call) => call.path === path);
};

/** What the POS calls after staff save something. */
export const refreshShop = async (type: string): Promise<void> => {
  const answer = await fetch("http://localhost:3100/api/revalidate", { method: "POST", body: JSON.stringify({ secret: "test-revalidation-secret", type }) });
  expect(answer.status).toBe(200);
};

/** Every test starts with a normal API, and the page can't reach the internet. */
export const test = base.extend({
  page: async ({ page }, runTest) => {
    await setApi();
    await page.route((url) => url.hostname !== "localhost", (route) => route.abort());
    await runTest(page);
    await setApi();
  },
});

export const logIn = async (page: Page, password: string): Promise<void> => {
  const form = page.locator("form").filter({ has: page.locator('input[name="password"]') });
  await form.locator('input[name="login"]').fill("01712345678");
  await form.locator('input[name="password"]').fill(password);
  await form.getByRole("button", { name: "Login", exact: true }).click();
};

export { expect };
