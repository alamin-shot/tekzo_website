import type { Page } from "@playwright/test";
import { PASSWORD } from "./fake-api/fixtures.mjs";
import { callsTo, expect, logIn, setApi, test } from "./support";

const PATH = "/featured-products";
const claw = (page: Page) => page.getByRole("region", { name: "Claw machine with the featured products" });
const machine = (page: Page) => claw(page).getByRole("group", { name: /^Claw machine/ });
const scale = (page: Page) => page.getByRole("region", { name: "Weigh two phones by price" });
const card = (page: Page, name: string) => page.locator("article").filter({ hasText: name });
const names = (page: Page) => page.locator("article h3").allTextContents();

/** Repeats an action until the page has woken up and the action has its effect. */
const until = (action: () => Promise<void>, effect: () => Promise<void>) => expect(async () => {
  await action();
  await effect();
}).toPass();

test("the page has the claw, the grid and the scale; sort and search show the grid only", async ({ page }) => {
  await page.goto(PATH);
  await expect(claw(page).getByText("0 of 5 grabbed")).toBeVisible(); // the sold-out one is not in the machine
  await expect(page.locator("article")).toHaveCount(6);
  await expect(scale(page)).toBeVisible();

  await page.goto(`${PATH}?sort_by=price_asc`);
  expect(await names(page)).toEqual(["Round Buds", "Small Phone", "Sold Phone", "Ultra Phone", "Star Phone", "Fold Phone"]);
  await expect(claw(page)).toHaveCount(0);
  await expect(scale(page)).toHaveCount(0);

  // The brand is not in the list, only in the product's details
  await page.goto(`${PATH}?search=quietbrand`);
  await expect(page.locator("article")).toHaveCount(1);
  await page.goto(`${PATH}?search=nothing-like-this`);
  await page.getByRole("link", { name: "Clear search" }).click();
  await expect(page.locator("article")).toHaveCount(6);
});

test("the claw is steered and dropped with the keyboard, and the grab stays for the visit", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto(PATH);
  const under = machine(page).getByText(/^Under the claw/);
  const first = await under.textContent();
  await until(() => machine(page).press("ArrowRight"), () => expect(under).not.toHaveText(first ?? "", { timeout: 1_000 }));
  const name = ((await under.textContent()) ?? "").replace("Under the claw: ", "").split(",")[0];
  await machine(page).press("Space");
  const result = page.getByRole("dialog");
  await expect(result.getByRole("heading", { level: 2 })).toHaveText(`You lifted the ${name}`);
  await page.keyboard.press("Escape");
  await expect(result).toHaveCount(0);
  await expect(machine(page)).toBeFocused();
  await page.reload();
  await expect(claw(page).getByText("1 of 5 grabbed")).toBeVisible();
});

test("the full drop runs through its steps and takes no orders meanwhile", async ({ page }) => {
  await page.goto(PATH);
  const drop = claw(page).getByRole("button", { name: "Drop it (Space)" });
  await until(() => drop.click({ timeout: 2_000 }), () => expect(machine(page)).not.toHaveAttribute("data-phase", "idle", { timeout: 500 }));
  await drop.click();
  await claw(page).getByRole("button", { name: "Steer the claw right" }).click();
  await expect(page.getByRole("dialog").getByRole("heading", { level: 2 })).toHaveText("You lifted the Star Phone");
  await page.getByRole("button", { name: "Grab another" }).click();
  await expect(machine(page)).toHaveAttribute("data-phase", "idle");
  await expect(claw(page).getByText("1 of 5 grabbed")).toBeVisible();
});

test("the scale weighs full prices, swaps a phone and opens the compare page", async ({ page }) => {
  await page.goto(PATH);
  await expect(scale(page).getByRole("status")).toHaveText("The Ultra Phone costs ৳600 less");
  const picker = page.getByRole("dialog");
  await until(() => scale(page).getByRole("button", { name: /^Ultra Phone/ }).click({ timeout: 2_000 }), () => expect(picker).toBeVisible({ timeout: 3_000 }));
  await expect(picker.getByText("Round Buds")).toHaveCount(0);
  await picker.getByRole("button", { name: /^Fold Phone/ }).click();
  await expect(scale(page).getByRole("status")).toHaveText("The Star Phone costs ৳1,200 less"); // 3,000 and not its booking money
  await scale(page).getByRole("button", { name: "Full compare" }).click();
  await expect(page).toHaveURL(/\/compare/);
  await expect(page.locator("main").getByText("Star Phone").first()).toBeVisible();
  await expect(page.locator("main").getByText("Fold Phone").first()).toBeVisible();
});

test("a pre-order shows booking money and the full price, and stays a pre-order in a guest's cart", async ({ page }) => {
  await page.goto(PATH);
  const fold = card(page, "Fold Phone");
  await expect(fold).toContainText("৳500");
  await expect(fold).toContainText("booking money");
  await expect(fold).toContainText("Full price ৳3,000");
  await expect(fold.getByRole("link", { name: "Pre-order: Fold Phone" })).toHaveAttribute("href", /featured-2/);
  const cart = () => page.evaluate(() => JSON.parse(localStorage.getItem("cart") ?? "[]"));
  await until(() => fold.getByRole("button", { name: /^Buy now/ }).click({ timeout: 2_000 }), async () => expect(await cart()).toMatchObject([{ slug: "featured-2", is_prebook: true, quantity: 1 }]));
});

test("a signed-in customer's save and purchase reach their account", async ({ page }) => {
  await page.goto(`/login?redirect=${encodeURIComponent(PATH)}`);
  await expect(async () => {
    if (page.url().includes("/login")) await logIn(page, PASSWORD);
    await page.waitForURL(/featured-products/, { timeout: 5_000 });
  }).toPass();
  const phone = card(page, "Star Phone");
  await until(() => phone.getByRole("button", { name: /^Save/ }).click({ timeout: 2_000 }), async () => expect((await callsTo("/customer/wishlists")).filter(({ method }) => method === "POST")).toHaveLength(1));
  await phone.getByRole("button", { name: /^Buy now/ }).click();
  await expect.poll(async () => (await callsTo("/customer/carts")).filter(({ method }) => method === "POST").length).toBe(1);
  await expect(phone.getByRole("button", { name: /^Go to checkout/ })).toBeVisible();
});

test("a broken API gives an error with a way to try again", async ({ page }) => {
  await setApi({ down: true });
  await page.goto(`${PATH}?search=not-kept-before`);
  await expect(page.getByRole("link", { name: /Try again|Clear search/ }).first()).toBeVisible();
});
