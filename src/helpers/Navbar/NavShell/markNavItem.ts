import { navKey } from "./navKey";

const centreOf = (el: Element): number => {
  const { left, width } = el.getBoundingClientRect();
  return left + width / 2;
};

/**
 * Marks the item of this page and the item TEKZO sits on (data-under), and
 * returns how far TEKZO is from the middle of the bar, in px. They differ for
 * the small desktop icons (data-nav-still): TEKZO then stays on Home.
 */
export function markNavItem(nav: HTMLElement, pathname: string): number {
  const items = [...nav.querySelectorAll<HTMLElement>("[data-nav-item]")];
  // Phone and desktop have their own copy of most items; only one is displayed.
  const shown = (key: string | null) => items.find((el) => el.dataset.navItem === key && el.getClientRects().length > 0);

  const current = shown(navKey(pathname));
  const under = current && !("navStill" in current.dataset) ? current : shown("home");
  const x = under ? Math.round(centreOf(under) - centreOf(nav)) : 0;

  for (const el of items) {
    el.toggleAttribute("data-under", el === under);
    if (el === current) el.setAttribute("aria-current", el.getAttribute("href") === pathname ? "page" : "true");
    else el.removeAttribute("aria-current");
  }
  return x;
}
