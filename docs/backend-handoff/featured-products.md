# Backend request: Featured Products page

**For:** the backend developer. **Date:** 28 December 2026.
Checked against the dev API (`192.168.68.63:8000`) and the public API (`web-api.tekzo.com.bd`), reading only.

The Featured Products page has a new design: a claw machine with up to eight products, a grid with "Sort by", and a scale that compares two prices. **All of it works with today's API; nothing here blocks the release.** Paths and field names marked "suggested" are only proposals. Choose your own and tell us.

Requests that both new pages share are in `new-arrivals-alerts-and-sections.md` and are not repeated here: stock alerts (A), `default_variant_id` and `variant_count`, `accent_color`, `care_months` (D).

## 1. What exists today

| Feature | Status | What we saw |
|---|---|---|
| The featured list | Exists | `GET /featured-products` answers a plain list: 8 products, no pages |
| Order of the list | Exists, but we don't know who sets it | We show it as it comes |
| Sorting | Missing | `sort_by`, `search`, `limit` and `page` are ignored without an error. We sort on our server |
| Search by brand | Partly | The list has no brand, so a search opens the details of up to 24 products |
| "Service warranty" | Partly | The list has `is_unofficial`. The text is in `service_warranty` of the details, and empty for 4 of the 7 phones |
| Official warranty | Exists | `official_warranty` in the list |
| Pre-order | Exists | `is_prebook` and `booking_amount` |
| Type of product ("phone") | Missing | Categories are "iPhone", "Galaxy", "Smart Phones". We use their shared parent (id 9) from `GET /categories` |
| Data for "Full compare" | Exists | `GET /product/{slug}` |

## 2. How the page gets its data

```
POS saves a product -> your webhook -> POST /api/revalidate -> we clear the tag "featured-products"
Visitor -> our server -> GET /featured-products   (kept until the webhook)
                      -> GET /categories          (kept until the webhook)
Search  -> our server -> GET /product/{slug}      (for the brand; kept until the webhook)
Tap on "Buy now" or "Full compare" -> browser -> GET /product/{slug}
```

What we assume:

- `final_price` is always the full price, also for a pre-order. `booking_amount` is what the customer pays now.
- `booking_amount` means a pre-order only when `is_prebook` is true. Normal phones have one too (3,000 for the Galaxy S26 Ultra); we don't show it on this page.
- A change of price, stock, order or the featured mark calls the webhook with type `featured-products` or `products`.

## 3. Requests

### A. Brand in the list (high)

**Why:** a search for "Samsung" has to find "Galaxy S26 Ultra". Today the first such search loads the details of every featured product.

**Suggested:** in each item of `GET /featured-products`, the same object as in the details:

```json
{ "id": 799, "slug": "galaxy-s26-ultra", "brand": { "id": 2, "name": "SAMSUNG", "slug": "samsung" } }
```

Use `null` when a product has no brand. Please add it to `GET /new-arrival-products` as well if it is missing there.

### B. Warranty text (high)

**Why:** warranty is one of the first things people look at. For an unofficial phone we can only write "Service warranty", because the exact terms are often missing.

1. Fill in `service_warranty` for these products: `galaxy-s26-ultra`, `galaxy-z-fold-8-ultra`, `nothing-phone-4a-pro`, `nothing-phone-4b`. The iPhones and the Xiaomi 18 Fold have it ("10-day replacement warranty and 1-year service ...").
2. **Suggested:** add `service_warranty` (string or `null`) and `warranty_day` (such as "18 Months", or `null`) to the list.

### C. Type of product (medium)

**Why:** the scale may only compare products of one kind. We work it out from category names and their parent, which breaks when somebody renames a category.

**Suggested:** `category.parent_id` in each item, or `product_type` with a fixed value such as `phone`, `tablet`, `earbuds`, `watch`; `null` when unknown. Without it, the scale compares products of the same category.

### D. Sorting and pages (can ship later)

**Why:** fine for 8 products, too heavy for 100.

**Suggested:** `GET /featured-products?sort_by=price_asc&search=samsung&page=1&per_page=12`, answering like `/new-arrival-products`:

```json
{ "data": { "data": [], "pagination": { "total": 8, "per_page": 12, "current_page": 1, "last_page": 1 } } }
```

| Case | Answer |
|---|---|
| `sort_by` is not `price_asc` or `price_desc` | `422` with `errors.sort_by` |
| `page` or `per_page` is not a whole number above 0 | `422` with `errors` per field |
| `page` after the last one | `200` with an empty list and the right `pagination` |
| Nothing found | `200` with an empty list |

**This changes the shape of the answer.** Please keep the plain list when none of these parameters is sent, so the live site doesn't break.

## 4. Fault to look at

| What | Details |
|---|---|
| `/search?query=samsung` answers 500 on the dev API | The public API answers normally. Seen on 28 December 2026 |

## 5. Two questions

1. Who sets the order of the featured products, and where? The first product starts under the claw, and the first eight in stock are in the machine.
2. Is there a maximum number of featured products?
