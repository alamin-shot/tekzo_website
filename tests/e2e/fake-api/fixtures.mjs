// Made-up shop data for the browser tests. No real customers or orders.
const IMAGE = "/all-product-banner.webp";

export const product = {
  id: 7, slug: "test-charger", product_name: "Test Charger 20W", product_image: IMAGE, headline: "",
  brand: { id: 1, name: "Testbrand", slug: "testbrand" },
  category: { id: 1, name: "Chargers", slug: "chargers" },
  breadcrumbs: [{ id: 2, name: "Test Cables", slug: "Test-Cables" }], gift_products: [], cares: [], videos: [], specifications: [], coupon: null,
  is_care: false, is_offer: false, is_upcoming: false, booking_amount: null, purchase_point: 0,
  images: [{ id: 1, image_path: IMAGE, attribute: { id: 1, color: "White" } }],
  variants: [{
    id: 71, product_id: 7, sku: "TEST-71", gtin: "4006381333931", mpn: null, stock: true, is_prebook: false,
    regular_price: 500, final_price: 450, discount_amount: 50, discount_label: "50 OFF",
    attribute_value: "White", attribute_values: [{ id: 1, value: "White" }],
    attribute: { id: 1, color: "White", image: IMAGE, images: [{ id: 1, image_path: IMAGE, is_primary: true }] },
  }],
  seoData: { title: "Test Charger 20W", description: "A charger that exists only in tests.", price: 450, currency: "BDT", availability: "InStock" },
};

const listed = { ...product, regular_price: 500, final_price: 450, stock: true };
const page = { data: [listed], pagination: { current_page: 1, last_page: 1, per_page: 12, total: 1 } };

// A list with a second page, as /category, /brand and /pre-owneds answer.
const listing = (name, slug, path) => ({
  id: 2, name, slug, banner: null, description: "", products: [listed], preOwneds: [], brand: { name, slug },
  pagination: { current_page: 1, last_page: 3, per_page: 1, total: 3 },
  seoData: { title: `${name} | TEKZO`, description: name, canonical: `http://localhost:3100${path}` },
});
const cables = listing("Test Cables", "Test-Cables", "/categories/Test-Cables");

export const user = { id: 1, name: "Test Customer", email: "customer@example.com", phone_number: "01712345678" };
export const PASSWORD = "correct-password";
export const order = { invoice_number: "TEST-1001", access_token: "test-access" };

/** Public GET answers, by path. Anything else answers with an empty list. */
export const publicData = {
  "/settings": { company_name: "TEKZO", company_logo: IMAGE, primary_phone_number: "+8801000000000", seoData: { title: "TEKZO" } },
  [`/product/${product.slug}`]: product,
  "/product/coupon-charger": { ...product, slug: "coupon-charger", coupon: { code: "PURELOOP", amount: "200.00" } },
  "/product/percent-coupon": { ...product, slug: "percent-coupon", coupon: { code: "TENOFF", discount_type: "percentage", amount: "10.00", min_purchase_amount: 5000 } },
  "/product/long-coupon": { ...product, slug: "long-coupon", coupon: { code: "NEWYEARSUPERSALE2027", amount: "12500.00" } },
  "/category/Test-Cables": cables,
  "/category/Test-Cables/products": cables,
  "/brand/testbrand/products": listing("Testbrand", "testbrand", "/brands/testbrand"),
  "/categories": [{ id: 2, name: "Test Cables", slug: "Test-Cables", logo: IMAGE }],
  "/outlets/test-outlet/detail": { id: 1, name: "Test Outlet", slug: "test-outlet", opens: "10:00:00", closes: "20:00:00", address: "Dhaka", images: [] },
  "/category-products": {
    categories: Array.from({ length: 40 }, (_, i) => i + 1).map((n) => ({ id: n, name: `Group ${n}`, slug: `group-${n}`, logo: IMAGE, banner: `http://localhost:9000/salamat-innovation/group-${n}.webp`, products: [{ ...listed, id: n, name: `Item ${n}`, category: undefined }] })),
    seoData: { title: "Categories From The Admin", description: "Categories text.", tags: "tag one, tag two", logo: "http://localhost:3100/logo.png" },
  },
  "/seos/featured-products": { title: "Featured", banner: "/featured/share.jpg" },
  // The admin's record points at the homepage, as the real one does.
  "/seos/refurbished": { title: "Refurbished Phones From The Admin", description: "Written in the admin.", tags: "a, b", banner: null, canonicalUrl: "http://localhost:3100" },
  "/search": { products: page, seoData: null },
  "/search-products": [listed],
  "/districts": [{ id: 1, name: "Dhaka" }, { id: 2, name: "Khulna" }],
  "/areas/1": [{ id: 11, name: "Dhanmondi", thana: "Dhanmondi", postcode: "1209", shipping_charge: 70 }],
  "/customer/guest-checkout-config": { otp_required: false },
  "/customer/recent-order": { ...order, status: "Pending", payment_method: "cod", grand_total: 520, items: [] },
};
