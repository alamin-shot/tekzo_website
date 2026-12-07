# Catalog listing API: filter, sort and total issues

**For:** backend team (Laravel API, `/api/v1`)
**From:** frontend (Next.js storefront)
**Tested:** 7 December 2026, against the dev API at `http://192.168.68.63:8000/api/v1`, by calling each endpoint directly (no frontend involved). Every finding below has a `curl` you can run to reproduce it.

---

## 1. Summary

The storefront's product listings (shop, category, brand, flash sale, new arrival, refurbished, used devices) all send the same filter keys. Several endpoints ignore some of them, apply them to a different price than the one they return, or return totals that don't add up. The frontend hides some of this, but users can't see it, and pagination and item counts end up wrong.

| # | Endpoint | Problem | Severity |
|---|---|---|---|
| B1 | `GET /new-arrival-products` | Ignores **every** filter and sort (`brand`, `category`, `stock`, `min_price`, `max_price`, `sort_by`, `search`) | **High** |
| B2 | `GET /brand/{slug}/products` | `max_price` / `min_price` return products outside the range | **High** |
| B3 | `GET /category/{slug}/products` | `max_price` returns products outside the range (e.g. `iphone`) | **High** |
| B4 | `GET /pre-owneds` | `stock` filter totals don't add up, and items returned for `out_of_stock` say `is_stock: true` | **High** |
| B5 | `GET /shops` | `min_price` returns products below the minimum | Medium |
| B6 | `GET /category/{slug}/products` | `sort_by=price_asc` isn't in ascending order of the returned price | Medium |
| B7 | `GET /pre-owneds` | `sort_by=price_desc` out of order; the same product's `final_price` changes between requests | Medium |
| B8 | `GET /flash-sales` | Ignores every filter and sort; no pagination block | Medium |
| B9 | `GET /shops`, `/category/{slug}/products`, `/brand/{slug}/products` | Ignore `search` | Medium |
| B10 | `GET /refurbisheds` | Returns 0 products (the site showed 3 earlier). Data or intended? | Question |
| B11 | `GET /pre-owneds` | Response key typo `categoryes` | Low |
| B12 | All | CORS: `http://192.168.68.63:3000` origin is refused | Low (dev only) |

**Likely common cause for B2, B3, B5, B6, B7:** the filter and sort seem to use a different price than the `final_price` the endpoint returns. Candidates are `regular_price`, a variant's price, or the price of a different pre-owned unit. **Please filter and sort on the same field you return as `final_price`** (with `regular_price` as the fallback when `final_price` is empty, which is what the storefront shows).

---

## 2. What the frontend sends (the contract)

Every listing page puts these keys in the URL and forwards them to the API unchanged:

| Key | Values | Meaning |
|---|---|---|
| `page` | `1`, `2`, … | Page number |
| `search` | free text, max 100 chars | Name contains (case-insensitive) |
| `brand` | brand `slug` (e.g. `apple`) | Only this brand |
| `category` | category `slug` (e.g. `iphone`, `Smart-Phones`) | Only this category |
| `stock` | `in_stock` \| `out_of_stock` | Availability |
| `min_price` | whole taka, digits only | `final_price >= min_price` |
| `max_price` | whole taka, digits only | `final_price <= max_price` |
| `sort_by` | `price_asc` \| `price_desc` \| `newest` (used devices) | Order |

**Expected behaviour for every listing endpoint:**
1. Every returned item satisfies **all** filters sent.
2. `pagination.total` is the number of items matching **all** filters (across all pages).
3. With `sort_by`, items are in order across the whole result, not just within the page.
4. Filters and sort use the same price the response returns as `final_price`.
5. An unknown or empty key is ignored (as now).

---

## 3. Findings in detail

### B1 · `/new-arrival-products` ignores all filters and sort (High)

Every request returns the same 352 total and the same first 12 items, whatever is sent.

```bash
curl "$API/new-arrival-products?page=1"                     # total 352
curl "$API/new-arrival-products?page=1&max_price=50000"     # total 352, same items
curl "$API/new-arrival-products?page=1&min_price=100000"    # total 352; returns ৳6,490, ৳8,490, ৳8,990 … (all below the minimum)
curl "$API/new-arrival-products?page=1&stock=out_of_stock"  # total 352, in-stock items
curl "$API/new-arrival-products?page=1&brand=apple"         # total 352, non-Apple items
curl "$API/new-arrival-products?page=1&category=iphone"     # total 352; e-reader, power banks, wall charger
curl "$API/new-arrival-products?page=1&sort_by=price_asc"   # order 6,490, 8,490, 8,990, 4,990, 6,900, 2,950 … (not sorted)
```

**User impact:** the frontend can only filter the 12 items it received. So "New arrivals → Apple" shows **0 products** even when Apple new arrivals exist on later pages, and sorting only sorts page 1.
**Fix:** apply the same filter and sort logic as `/shops`.

### B2 · `/brand/{slug}/products` price range not respected (High)

```bash
curl "$API/brand/apple/products?page=1&max_price=50000"
# total 41. Returned on page 1: iMac ৳200,000; iPhone 18 Pro Max ৳197,000;
# MacBook Air M5 ৳175,000; MacBook Air M4 ৳145,000 … (10 of 12 items are above ৳50,000)

curl "$API/brand/samsung/products?page=1&max_price=50000"
# Galaxy Tab S11 ৳76,500 returned

curl "$API/brand/samsung/products?page=1&min_price=100000"
# Galaxy S25 Ultra ৳98,500; Galaxy S25 Edge ৳76,500; Galaxy Tab S11 ৳76,500 returned (all below ৳100,000)
```

**Expected:** only products whose `final_price` is within the range; `total` counts only those.
**Note:** for Samsung only a few items slip through, which suggests the filter matches when **any variant** is in range while the listing shows a different variant's price. For Apple it looks broken outright (an iMac at ৳200,000 for "max ৳50,000").

### B3 · `/category/{slug}/products` `max_price` not respected (High)

```bash
curl "$API/category/iphone/products?page=1&per_page=8&max_price=50000"
# total 6. Every product returned is above ৳50,000:
#   iPhone 14 ৳74,500 · iPhone 14 Plus ৳76,000 · iPhone 15 Plus ৳90,500
#   iPhone 17 ৳124,500 · iPhone 18 Pro Max ৳197,000 · iPhone 13 ৳63,000
```

`/category/Smart-Phones/products?max_price=50000` passed, so this may depend on how prices are stored for some products (variants?).
**User impact:** the storefront hides these rows, so the user sees an empty grid while the API says 6 matches.

### B4 · `/pre-owneds` stock filter is inconsistent (High)

```bash
curl "$API/pre-owneds?page=1"                      # total 29
curl "$API/pre-owneds?page=1&stock=in_stock"       # total 7
curl "$API/pre-owneds?page=1&stock=out_of_stock"   # total 28
```

- 7 + 28 = **35**, but there are only **29** products. Some products count as both in and out of stock.
- Every item returned for `stock=out_of_stock` has `"is_stock": true` (iPhone 13, iPhone 14 Plus, iPhone 14, iPhone 17, iPhone 17 Pro …).
- Without the filter, all 12 items on page 1 have `is_stock: true`, but `in_stock` matches only 7 products in total.

**Expected:** `in_stock` + `out_of_stock` totals = unfiltered total, and every returned item's `is_stock` agrees with the filter. If a grouped product has several units, decide on one rule (e.g. "in stock if any unit is in stock") and use it for both the filter and `is_stock`.

### B5 · `/shops` `min_price` returns products below the minimum (Medium)

```bash
curl "$API/shops?page=1&min_price=100000"
# total 105. Includes: Apple Watch Ultra 3 ৳97,500; OnePlus Pad 4 ৳95,000
```

The `max_price`, `stock`, `brand` and `category` checks on `/shops` passed. These two items probably have a `regular_price` (or a variant) at ৳100,000 or more while the `final_price` shown is lower.

### B6 · `/category/{slug}/products` price sort not in order (Medium)

```bash
curl "$API/category/Smart-Phones/products?page=1&per_page=8&sort_by=price_asc"
# final_price order: 10,499 · 13,390 · 14,500 · 14,890 · 17,100 · 15,500 · 15,500 · 15,699
#                                                     ^^^^^^ out of order
```

Same root cause as above: sorted on a different price than the one returned.

### B7 · `/pre-owneds` sort and price instability (Medium)

```bash
curl "$API/pre-owneds?page=1&sort_by=price_desc"
# 159,990 · 138,000 · 118,000 · 98,000 · 101,000   (98,000 before 101,000)
```

The same product returns a different `final_price` from one request to the next:

| Product (id) | Request | `final_price` |
|---|---|---|
| iPhone 13 (469) | `?page=1` | 41,500 |
| iPhone 13 (469) | `?brand=apple` | 41,000 |
| iPhone 13 (469) | `?stock=in_stock` | 42,000 |
| iPhone 17 (378) | `?page=1` | 96,000 |
| iPhone 17 (378) | `?brand=apple` | 101,000 |
| iPhone 17 (378) | `?stock=in_stock` | 94,000 |

These look like grouped products, where each request picks a different unit's price. **Expected:** a stable "display price" per grouped product (e.g. the lowest available unit's price), used for the returned `final_price`, for `min_price`/`max_price`, and for sorting.

Separately: `OnePlus Nord CE 3 Lite` at **৳159,990** looks like a data-entry error (other Nord models are about ৳27,000).

### B8 · `/flash-sales` ignores filters and sort (Medium)

```bash
curl "$API/flash-sales?page=1"                     # 5 products
curl "$API/flash-sales?page=1&max_price=50000"     # same 5, incl. VOLTME Hako 600W ৳60,000
curl "$API/flash-sales?page=1&stock=out_of_stock"  # same 5 (all in stock)
curl "$API/flash-sales?page=1&category=iphone"     # same 5 (power stations, chargers …)
curl "$API/flash-sales?page=1&sort_by=price_asc"   # 60,000 · 9,500 · 9,000 · 1,212 · 4,000 (unsorted)
```

There is also no `pagination` object in the response. With 5 items the frontend filters and sorts them itself, so users see correct results today. It will break once a flash sale has more products than fit in one response.
**Ask:** either support the filters and sort plus `pagination` like `/shops`, or confirm that `/flash-sales` always returns the full list unpaginated.

### B9 · Listing endpoints ignore `search` (Medium)

```bash
curl "$API/shops?page=1&search=pro"                          # total 1886 (unfiltered); "ReTerminal Sticky", "ECOFLOW Power Bank" …
curl "$API/category/iphone/products?page=1&search=pro"       # total 18 (unfiltered); "iPhone Duo", "iPhone Air"
curl "$API/brand/apple/products?page=1&search=pro"           # total 65 (unfiltered); "iMac", "MacBook Air M5"
```

`/pre-owneds?search=pro` works (5 matches), so it's only the three endpoints above.
**Current workaround:** when a search term is set, the frontend calls `/search-products?query=…` instead and filters that list itself. That gives **one page of results only, with no pagination**, and the item count is the length of that one page.
**Ask:** support `search` on these three endpoints (name contains, case-insensitive), combined with the other filters and pagination. The frontend can then drop the workaround.

### B10 · `/refurbisheds` returns nothing (Question)

```bash
curl "$API/refurbisheds"               # {"data":{"data":[],"pagination":{"total":0,…}}}
curl "$API/refurbisheds?per_page=100"  # total 0 (and per_page is capped at 48)
```

Earlier the site showed 3 refurbished iPhones (৳67,000 / ৳96,000 / ৳120,000). Were they removed on purpose, or is the endpoint's query broken?
Also: the frontend asks for `per_page=100` to load the whole list, but the API caps it at 48. If there can be more than 48 refurbished products, the frontend needs to page through them. Please confirm the cap.

### B11 · `categoryes` typo in `/pre-owneds` (Low)

The response returns category options under `data.categoryes`. The frontend reads that key as-is. If you rename it to `categories`, keep `categoryes` for one release, or tell us so we change both sides together.

### B12 · CORS for LAN development (Low, dev only)

```bash
curl -I -H "Origin: http://192.168.68.63:3000" "$API/sliders"   # no Access-Control-Allow-Origin header
curl -I -H "Origin: http://localhost:3000"     "$API/sliders"   # allowed
```

Browsers block the API when the site is opened via the LAN address, which shows up as `TypeError: Failed to fetch`. Add `http://192.168.68.63:3000` (or the dev machine's LAN origin) to `allowed_origins` in `config/cors.php`, then run `php artisan config:clear`.

---

## 4. What passed

So you don't need to re-check these:

- `/shops`: `max_price`, `stock` (both values), `brand`, `category`, `sort_by` (both directions) are correct, and totals change accordingly.
- `/category/{slug}/products`: `min_price`, `stock`, `brand`; `sort_by=price_desc`.
- `/brand/{slug}/products`: `stock`, `category`, `sort_by`.
- `/pre-owneds`: `search`, `brand`, `min_price`, `max_price`, `sort_by=price_asc`, `sort_by=newest`.

---

## 5. How to verify a fix

`$API` is the API base, e.g. `http://192.168.68.63:8000/api/v1`. For any endpoint and filter:

1. Every returned item satisfies the filter (check `final_price`, `is_stock`, `brand.slug`, `category.slug`).
2. `pagination.total` changes when the filter changes, and matches the number of items across all pages.
3. For `stock`: total(`in_stock`) + total(`out_of_stock`) = total(no filter).
4. For `sort_by`: `final_price` values are in order on page 1, and page 2 continues the order.

After deploying a fix, the storefront's cached responses must be purged (it caches listing responses until `POST /api/revalidate` is called), otherwise the site keeps showing the old data.
