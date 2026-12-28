// New arrivals for the browser tests: products in stock, coming soon and out of
// stock on page 1, and a second page.
const IMAGE = "/all-product-banner.webp";
const PER_PAGE = 12;

const product = (id, name, final_price, more = {}) => ({
  id, slug: `arrival-${id}`, product_name: name, product_image: IMAGE, regular_price: final_price, final_price, discount_amount: 0, discount_label: null,
  is_stock: true, is_upcoming: false, is_offer: false, purchase_point: 50, booking_amount: null, coupon: null,
  category: { id: 1, name: "Chargers", slug: "chargers" }, brand: { id: 1, name: "Testbrand", slug: "testbrand" }, ...more,
});
const soon = { is_stock: false, is_upcoming: true };

const arrivals = [
  product(1, "Arrival Plug", 900),
  product(2, "Arrival Dock", 1500, { regular_price: 2000, discount_amount: 500 }),
  product(3, "Arrival Lamp", 700),
  product(4, "Arrival Fan", 3000),
  ...Array.from({ length: 6 }, (_, i) => product(11 + i, `Future Phone ${i + 1}`, 20000 + i * 1000, soon)),
  product(21, "Gone Kettle", 1800, { is_stock: false }),
  product(22, "Gone Heater", 5200, { is_stock: false }),
  ...Array.from({ length: 5 }, (_, i) => product(31 + i, `Second Page Item ${i + 1}`, 400 + i)),
];

const variant = (p, n, color) => ({
  id: p.id * 10 + n, product_id: p.id, sku: `ARR-${p.id}-${n}`, stock: p.is_stock, is_prebook: false, regular_price: p.regular_price, final_price: p.final_price,
  discount_amount: p.discount_amount, attribute_value: color, attribute: { id: n, color, image: IMAGE, images: [] },
});
/** The dock comes in two colours; everything else in one. */
const details = (p) => ({ ...p, images: [], cares: [], gift_products: [], variants: ["Black", "White"].slice(0, p.id === 2 ? 2 : 1).map((color, i) => variant(p, i + 1, color)) });

/** Answers the new arrivals addresses, or undefined for any other path. */
export function newArrivalsAnswer(path, query) {
  if (path === "/new-arrival-products") {
    const search = (query.get("search") || "").toLowerCase();
    const found = arrivals.filter((p) => p.product_name.toLowerCase().includes(search));
    const page = Number(query.get("page")) || 1;
    return { data: { data: found.slice((page - 1) * PER_PAGE, page * PER_PAGE), pagination: { total: found.length, per_page: PER_PAGE, current_page: page, last_page: Math.ceil(found.length / PER_PAGE) || 1 } } };
  }
  const one = arrivals.find((p) => path === `/product/${p.slug}`);
  return one && { data: details(one) };
}
