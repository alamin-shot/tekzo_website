import { test, expect } from "./support";

// Chrome on Android (and other browsers) can repaint light sites when the
// phone is in dark mode. The shop has its own colours, so it must opt out.
test("the browser's auto dark mode does not repaint the nav", async ({ page }) => {
  await page.goto("/login");
  const wishlist = page.getByRole("link", { name: /^Wishlist, / });
  await expect(wishlist).toBeVisible();
  await page.waitForTimeout(1000); // TEKZO has reached its item
  const normal = await wishlist.screenshot();

  const browser = await page.context().newCDPSession(page);
  await browser.send("Emulation.setAutoDarkModeOverride", { enabled: true });
  await page.emulateMedia({ colorScheme: "dark" });
  await page.waitForTimeout(500); // let the repaint happen, if there is one

  expect((await wishlist.screenshot()).equals(normal)).toBe(true);
});

// The rules Dark Reader's "Static" mode adds to every page: they repaint every
// element, which used to turn the nav into a plain rectangle with blue links.
const DARK_READER_STATIC = `
  html, body, :not([style*="background-color:"]):not(iframe) { background-color: rgb(16, 20, 23) !important; }
  html, body, :not([style*="color:"]) { color: rgb(167, 158, 139) !important; }
  a:not([style*="color:"]) { color: rgb(128, 182, 204) !important; }
  :not([style*="border-color:"]), ::before, ::after { border-color: rgb(80, 107, 134) !important; }
  div:empty { background-color: rgba(16, 20, 23, 0.5) !important; }
`;

for (const [device, width] of [["desktop", 1280], ["phone", 390]] as const) {
  test(`a dark mode extension does not repaint the nav (${device})`, async ({ page }) => {
    await page.setViewportSize({ width, height: 800 });
    await page.goto("/login");
    const nav = page.getByRole("navigation").filter({ hasText: "Home" });
    await expect(nav).toBeVisible();
    const colours = () =>
      nav.evaluate((el) =>
        [el, ...el.querySelectorAll("*")].map((node) => {
          const { backgroundColor, color } = getComputedStyle(node);
          return `${node.tagName} ${node.getAttribute("class") ?? ""}: ${backgroundColor} ${color}`;
        }),
      );
    await page.waitForTimeout(1000); // TEKZO has reached its item
    const normal = await colours();

    await page.addStyleTag({ content: DARK_READER_STATIC });
    await page.waitForTimeout(500); // the nav colours fade over 0.3s

    expect(await colours()).toEqual(normal);
  });
}
