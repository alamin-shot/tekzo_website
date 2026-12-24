// Flash sale data for the browser tests: two running deals that share a
// product, one deal that has ended but is still listed, and a product of no deal.
const IMAGE = "/all-product-banner.webp";
const DAY = 86_400_000;

/** A POS date: Bangladesh time, without a time zone. */
const posDate = (time) => new Date(time + 6 * 3_600_000).toISOString().slice(0, 19).replace("T", " ");

const product = (id, name, final_price) => ({
  id, slug: `flash-${id}`, product_name: name, product_image: IMAGE, regular_price: 1000, final_price, discount_label: "OFF",
  is_stock: true, is_offer: true, purchase_point: 0, booking_amount: 0, coupon: null,
  category: { id: 1, name: "Chargers", slug: "chargers" }, brand: { id: 1, name: "Testbrand", slug: "testbrand" },
});

const cables = Array.from({ length: 10 }, (_, i) => product(100 + i, `Cable ${i + 1}`, 900));
const shared = product(1, "Shared Adapter", 500);
const hub = product(2, "Power Hub", 700);
const ended = product(3, "Ended Speaker", 800);
const loose = product(4, "Loose Lamp", 950);

const start = Date.now();
const deals = [
  { id: 1, slug: "cable-week", title: "Cable Week", banner: IMAGE, start_at: posDate(start - 2 * DAY), end_at: posDate(start + 6 * DAY), products: [...cables, shared] },
  { id: 2, slug: "hub-days", title: "Hub Days", banner: IMAGE, start_at: posDate(start - 5 * DAY), end_at: posDate(start + 2 * DAY), products: [hub, shared] },
  { id: 3, slug: "old-deal", title: "Old Deal", banner: IMAGE, start_at: posDate(start - 9 * DAY), end_at: posDate(start - DAY), products: [ended] },
];

/** Answers the flash sale addresses, or undefined for any other path. */
export function flashSaleAnswer(path, query) {
  if (path === "/offers") return { data: { offers: deals.map(({ products, ...offer }) => offer), pagination: { last_page: 1 } } };
  if (path === "/flash-sales") {
    const search = (query.get("search") || "").toLowerCase();
    const products = [hub, shared, ...cables, ended, loose].filter((p) => p.product_name.toLowerCase().includes(search));
    return { data: { products, offer: { end_at: deals[1].end_at }, seoData: null } };
  }
  const deal = deals.find((d) => path === `/offer/${d.slug}/products`);
  return deal && { offer: deal, products: deal.products, pagination: { last_page: 1 } };
}
