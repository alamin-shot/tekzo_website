import { expect, test } from "./support";

// Read as search engines do: the HTML before any script runs.
const htmlOf = async (request: { get: (path: string) => Promise<{ text: () => Promise<string> }> }, path: string) => (await request.get(path)).text();

test("the home page states each benefit once and promises nothing the shop has not confirmed", async ({ request }) => {
  const html = await htmlOf(request, "/");
  const body = html.slice(html.indexOf("<body")).replace(/<script[\s\S]*?<\/script>/g, "");
  expect(body.match(/Warranty Shown per Product/g)).toHaveLength(1);
  expect(body).toContain("How long does delivery take?");
  expect(body).not.toMatch(/lowest competitive|gray.market|100% genuine|authorized (global )?channels|official warranties/i);
});

test("a FAQ answer opens and closes", async ({ page }) => {
  await page.goto("/");
  const question = page.getByRole("button", { name: "Is TEKZO an authorised dealer?" });
  await question.click();
  await expect(question).toHaveAttribute("aria-expanded", "true");
  await expect(page.getByText("officially authorised dealer of")).toBeVisible();
  await question.click();
  await expect(question).toHaveAttribute("aria-expanded", "false");
});

test("product data for Google has delivery terms and no return period", async ({ request }) => {
  const html = await htmlOf(request, "/product/test-charger");
  expect(html).toContain("OfferShippingDetails");
  expect(html).not.toContain("MerchantReturnPolicy");
});

test("used devices promise no fixed warranty or replacement", async ({ request }) => {
  expect(await htmlOf(request, "/used-device")).not.toMatch(/12-months warranty|15.Days? Replacement|on every device|best price guaranteed/i);
});
