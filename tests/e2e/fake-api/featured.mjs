// Featured products for the browser tests: phones of two categories, one of them
// a pre-order, two gadgets, and one product that is sold out.
const IMAGE = "/all-product-banner.webp";
const IPHONE = { id: 31, name: "iPhone", slug: "iphone" };
const ANDROID = { id: 32, name: "Smart Phones", slug: "smart-phones" };
const SOUND = { id: 33, name: "Earbuds", slug: "earbuds" };

const product = (id, name, category, final_price, more = {}) => ({
  id: 900 + id, slug: `featured-${id}`, product_name: name, product_image: IMAGE, regular_price: final_price, final_price, discount_amount: 0, discount_label: null,
  is_stock: true, is_upcoming: false, is_prebook: false, is_offer: false, purchase_point: 100, booking_amount: 0, coupon: null, category, ...more,
});

const featured = [
  product(1, "Star Phone", IPHONE, 1800, { regular_price: 2000, discount_amount: 200 }),
  product(2, "Fold Phone", IPHONE, 3000, { is_prebook: true, booking_amount: 500 }),
  product(3, "Ultra Phone", ANDROID, 1200),
  product(4, "Round Buds", SOUND, 300),
  product(5, "Small Phone", ANDROID, 700),
  product(6, "Sold Phone", ANDROID, 900, { is_stock: false }),
];

/** The brand is only in a product's details, as in the real API. */
const details = (p) => ({
  ...p, brand: { id: 9, name: p.id === 904 ? "Quietbrand" : "Testbrand", slug: "testbrand" }, images: [], cares: [], gift_products: [],
  variants: [{
    id: p.id * 10, product_id: p.id, sku: `FEAT-${p.id}`, stock: p.is_stock, is_prebook: p.is_prebook, regular_price: p.regular_price, final_price: p.final_price,
    discount_amount: p.discount_amount, attribute_value: "Black", attribute: { id: 1, color: "Black", image: IMAGE, images: [] },
  }],
});

/** Answers the featured addresses, or undefined for any other path. */
export function featuredAnswer(path) {
  if (path === "/featured-products") return { data: featured };
  const one = featured.find((p) => path === `/product/${p.slug}`);
  return one && { data: details(one) };
}
