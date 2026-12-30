import { expect, setApi, test } from "./support";

const RESULT = "/order/successful?invoice=TEST-1001&token=test-access";

test("the points of an order show once, then go away by themselves", async ({ page }) => {
  await setApi({ points: { earned_points: 1150 } });
  await page.goto(RESULT);
  const popup = page.getByText("You earned 1,150 points!");
  await expect(popup).toBeVisible();
  await expect(popup).toBeHidden({ timeout: 8_000 });

  await page.reload();
  await expect(page.getByText("#TEST-1001")).toBeVisible();
  await page.waitForTimeout(1500);
  await expect(popup).toHaveCount(0);
});

test("points that wait for delivery say so", async ({ page }) => {
  await setApi({ points: { earned_points: 50, points_credited: false } });
  await page.goto(RESULT);
  await expect(page.getByText("You'll get 50 points after delivery")).toBeVisible();
});

test("an order without points shows no popup", async ({ page }) => {
  const reply = page.waitForResponse(/recent-order/);
  await page.goto(RESULT);
  await reply;
  await page.waitForTimeout(1000);
  await expect(page.getByText(/\d points/)).toHaveCount(0);
});
