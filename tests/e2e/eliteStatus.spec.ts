import { expect, setApi, test } from "./support";

test("the Elite Status goal is the next tier", async ({ page, context }) => {
  await setApi({ elite: true });
  await context.addCookies(["auth_token", "has_auth"].map((name) => ({ name, value: "1", url: "http://localhost:3100" })));
  await page.goto("/dashboard/elite-status");
  await expect(page.getByText("Goal: 15,000 points")).toBeVisible();
  await expect(page.getByText("60.0% Completed")).toBeVisible();
  await expect(page.getByText("6,000 points needed to level up")).toBeVisible();
  await expect(page.getByText("Tier Reached!")).toHaveCount(0);
});
