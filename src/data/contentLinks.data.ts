// Paths written in descriptions that 404 -> the listing page that exists.
export const PATH_FIXES: ReadonlyMap<string, string> = new Map([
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
export const KNOWN_ROUTES: ReadonlySet<string> = new Set([
  "", "product", "categories", "category", "brands", "brand", "shop", "blog", "news", "policy", "outlets",
  "marketplace", "used-device", "faq", "about-us", "contact-us", "tekzo-care", "flash-sale", "compare",
]);
