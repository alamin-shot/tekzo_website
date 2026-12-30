// Used phones for the browser tests: a model with stock, and one that is sold out.
const IMAGE = "/all-product-banner.webp";

const unit = (id, slug, name, final_price, is_stock, battery_health) => ({
  id, product_id: 700, product_variant_id: 7000 + id, slug, product_name: name, product_image: IMAGE, short_description: "<p>Text</p>",
  regular_price: final_price, final_price, discount_amount: 0, discount_label: null, is_box: false, is_stock, battery_health,
  charging_time: null, official_service_warranty: null, attributes: [{ name: "Storage", value: "128GB" }],
});

const model = (slug, name, units, sold, title) => {
  const onSale = units.filter((u) => u.is_stock);
  return {
    preOwneds: units, recently_sold: sold, available_count: onSale.length, sold_count: 15,
    lowest_price: onSale.length ? Math.min(...onSale.map((u) => u.final_price)) : null,
    pagination: { current_page: 1, last_page: 1, per_page: 12, total: units.length },
    brand: { id: 40, name: "Testbrand", shop_banner: IMAGE },
    seoData: { title, description: `${name} text.`, canonical: `http://localhost:3100/used-device/${slug}`, siteName: "TEKZO" },
  };
};

const models = {
  "test-phone-13": model("test-phone-13", "Test Phone 13",
    [unit(1, "test-phone-13", "Test Phone 13", 39500, true, "84"), unit(2, "test-phone-13", "Test Phone 13", 39000, true, "n/a")],
    [unit(3, "test-phone-13", "Test Phone 13", 38000, false, null)],
    "Used Test Phone 13 Price in Bangladesh | From ৳39,000 | TEKZO"),
  "test-phone-15": model("test-phone-15", "Test Phone 15", [unit(4, "test-phone-15", "Test Phone 15", 60000, false, "90")], [], "Used Test Phone 15 Price in Bangladesh"),
};

const group = (slug, name, total_available) => ({ product: { id: total_available, name, slug }, total_available, preOwneds: models[slug]?.preOwneds ?? [] });
const grouped = { groups: [group("other-tab", "Other Tab", 1), group("test-phone-13", "Test Phone 13", 2)], pagination: null, seoData: null };

/** Answers the used-phone addresses, or undefined for any other path. */
export function usedDevicesAnswer(path) {
  if (path === "/pre-owneds/grouped") return { data: grouped };
  const slug = path.match(/^\/pre-owneds\/([^/]+)\/products$/)?.[1];
  return models[slug] && { data: models[slug] };
}
