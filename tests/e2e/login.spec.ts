import { expect, logIn, setApi, test } from "./support";

test("the dashboard asks for login, then returns to the page the customer wanted", async ({ page }) => {
  await page.goto("/dashboard/all-orders");
  await expect(page).toHaveURL(/\/login\?redirect=/);
  await logIn(page, "wrong-password");
  await expect(page.getByText("Wrong phone number or password.")).toBeVisible();

  await logIn(page, "correct-password");
  await expect(page).toHaveURL(/\/dashboard\/all-orders$/);
});

test("a login link can't send the customer to another website", async ({ page }) => {
  await page.goto("/login?redirect=//evil.example/fake-shop");
  await logIn(page, "correct-password");
  await expect(page).toHaveURL("http://localhost:3100/");
});

test("an unreachable API doesn't sign the customer out", async ({ page, context }) => {
  await context.addCookies(["auth_token", "has_auth"].map((name) => ({ name, value: "1", url: "http://localhost:3100" })));
  await page.goto("/dashboard/all-orders");
  await setApi({ down: true });
  await page.reload();

  await expect(page).toHaveURL(/\/dashboard\/all-orders$/);
  expect((await context.cookies()).map((cookie) => cookie.name)).toContain("auth_token");
});
