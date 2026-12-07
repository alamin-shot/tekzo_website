# `GET /api/v1/search`: filters are ignored

**Status:** resolved. Fixed by the backend and checked on the dev API and the website on 2026-12-07: all filter totals match, sold-out products sort last, filter changes go back to page 1, and page links keep the filters.
**Frontend:** done. The website sends every filter, so nothing changes on the website when this is fixed.
**Found:** 2026-12-07, dev API `http://192.168.68.63:8000/api/v1`.

## Summary

The search results page (`/search`) now has the same filter bar as the shop: availability, brand, category, price range and sort. The website sends all of these to `GET /api/v1/search`. The endpoint uses only `query` and `page` and ignores everything else, so every filter returns the same results.

`GET /api/v1/shops?search=…` already supports all of these filters correctly. `/search` should do the same.

## Reproduction

Every request below returns **total 104**, with products in the same order:

```bash
B="http://192.168.68.63:8000/api/v1/search?query=iphone"

curl -s "$B"                          # total 104
curl -s "$B&stock=in_stock"           # total 104, still contains is_stock:false
curl -s "$B&stock=out_of_stock"       # total 104, still contains is_stock:true
curl -s "$B&brand=samsung"            # total 104, no Samsung filtering
curl -s "$B&category=iphone"          # total 104, includes phone-cases
curl -s "$B&min_price=100000"         # total 104, first prices 77,500 / 88,500
curl -s "$B&max_price=50000"          # total 104, first prices 77,500 / 88,500
curl -s "$B&sort_by=price_asc"        # same order as unsorted
```

For comparison, `/shops` filters the same search term correctly:

```bash
S="http://192.168.68.63:8000/api/v1/shops?search=iphone"

curl -s "$S"                          # total 23
curl -s "$S&stock=in_stock"           # total 20, all is_stock:true
curl -s "$S&stock=out_of_stock"       # total 3,  all is_stock:false
curl -s "$S&brand=apple"              # total 18
curl -s "$S&min_price=100000"         # total 10
curl -s "$S&max_price=50000"          # total 5
curl -s "$S&sort_by=price_asc"        # 8,499 → 8,499 → 8,500 …
```

## Parameters the website sends

`GET /api/v1/search?query=…&page=…&brand=…&category=…&stock=…&min_price=…&max_price=…&sort_by=…`

A parameter is sent only when the user has set it. Empty means "no filter".

| Parameter | Values | Required behaviour (same as `/shops`) |
|---|---|---|
| `query` | free text | Already works. Keep the current matching. |
| `page` | 1, 2, … | Already works. |
| `stock` | `in_stock`, `out_of_stock` | Keep only products with `is_stock` true or false. |
| `brand` | brand slug, e.g. `apple` | Keep only that brand. |
| `category` | category slug, e.g. `iphone` | Keep only that category. |
| `min_price` | integer ৳ | `final_price >= min_price`. |
| `max_price` | integer ৳ | `final_price <= max_price`. |
| `sort_by` | `price_asc`, `price_desc` | Sort by `final_price`. Put sold-out products last on price sorts, as in `/shops`. No value: keep relevance order. |

## Requirements

1. **Apply filters before paging.** `pagination.total` and `last_page` must count only the filtered results. The website shows `pagination.total` as "N items".
2. **Combine filters with AND.** For example, `brand=apple&stock=in_stock&max_price=50000` returns Apple products that are in stock and cost ৳50,000 or less.
3. **Ignore unknown or empty values** instead of returning an error.
4. **Keep the response shape** (`data.data[]` and `data.pagination`). The website reads it as it is.
5. **Product with no price:** `final_price: 0`. The website shows "Price coming soon". On price filters, treat it like `/shops` does.

## Simplest fix

`/shops` already has this filter logic (stock, brand, category, price and sort). Reuse the same query scopes in the `/search` controller after the text match, instead of writing them again.

## How to check the fix

The fix is correct when all of the following are true:

- [ ] `…/search?query=iphone&stock=in_stock` → every product has `is_stock: true`, and the total is less than the unfiltered 104.
- [ ] `…&stock=out_of_stock` → every product has `is_stock: false`.
- [ ] The in-stock total plus the out-of-stock total equals the unfiltered total.
- [ ] `…&brand=apple` → every product has `brand.slug = apple`.
- [ ] `…&category=iphone` → no `phone-cases` results.
- [ ] `…&min_price=100000` → every `final_price >= 100000`.
- [ ] `…&max_price=50000` → every `final_price <= 50000`.
- [ ] `…&sort_by=price_asc` → prices go up; sold-out products are last.
- [ ] `pagination.total` changes with every filter above.

## After deployment

1. Deploy the API.
2. Clear the backend response cache (`DELETE /response-cache`).
3. Tell the frontend team. No website deploy is needed, and the website doesn't cache this request, so the filters work at once.

## Note: different results from `/search` and `/shops`

For the same term, the two endpoints return different result sets: `/search?query=iphone` returns 104 products and `/shops?search=iphone` returns 23. `/search` matches more loosely; for example, it includes phone cases. This doesn't block the fix. If the two are meant to match, decide which matching rule is correct.
