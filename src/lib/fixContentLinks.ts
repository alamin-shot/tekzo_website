/**
 * Many backend descriptions carry links pasted as a Google search for one of
 * our own URLs (`https://www.google.com/search?q=https://www.tekzo.com.bd/…`),
 * and most of those URLs were never real pages. This points them at the page
 * they were meant for. Every other link is returned unchanged.
 */

// Paths written in descriptions that 404 -> the listing page that exists.
const PATH_FIXES: ReadonlyMap<string, string> = new Map([
  ["accessories", "/categories/mobile-accessories"],
  ["power-bank", "/categories/Power-Bank"],
  ["power-banks", "/categories/Power-Bank"],
  ["powerbank", "/categories/Power-Bank"],
  ["smartwatches", "/categories/smart-watches"],
  ["smart-watches", "/categories/smart-watches"],
  ["smartphones", "/categories/Smart-Phones"],
  ["mobiles", "/categories/Smart-Phones"],
  ["chargers", "/categories/wall-charger"],
  ["travel-adapters", "/categories/Travel-Chargers"],
  ["speakers", "/categories/portable-speakers"],
  ["earbuds", "/categories/earbuds"],
  ["tablet-accessories", "/categories/tablet-cases"],
  ["home-appliances", "/categories/home-appliances"],
]);

// First path segments that are real storefront routes; kept as written.
const KNOWN_ROUTES: ReadonlySet<string> = new Set([
  "", "product", "categories", "category", "brands", "brand", "shop", "blog", "news", "policy", "outlets",
  "marketplace", "used-device", "faq", "about-us", "contact-us", "tekzo-care", "flash-sale", "compare",
]);

const GOOGLE_HOST = /^(www\.)?google\.com$/i;
const OWN_HOST = /^(www\.)?tekzo\.com\.bd$/i;

/** `href` is the raw attribute value, so `&` may be written as `&amp;`. */
export function fixContentHref(href: string): string {
  if (!/google\.com\/search/i.test(href)) return href;

  try {
    const google = new URL(href.replace(/&amp;/g, "&"));
    if (!GOOGLE_HOST.test(google.hostname) || google.pathname !== "/search") return href;

    const target = new URL(google.searchParams.get("q") ?? "");
    if (!/^https?:$/.test(target.protocol) || !OWN_HOST.test(target.hostname)) return href;

    const path = target.pathname.replace(/^\/+|\/+$/g, "");
    const fixed = PATH_FIXES.get(path.toLowerCase());
    if (fixed) return fixed;

    // Unknown page: the shop is better than a 404.
    if (!KNOWN_ROUTES.has(path.split("/")[0].toLowerCase())) return "/shop";
    return `/${path}${target.search}`.replace(/&/g, "&amp;").replace(/"/g, "&quot;");
  } catch {
    return href; // not a parseable URL; leave the link alone
  }
}
