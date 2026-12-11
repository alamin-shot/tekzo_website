# Brand images return `null` in the API, though the admin panel shows them

**Date:** 11 December 2026
**Status:** resolved on 11 December 2026: AIKO now returns its images. Superseded by `MASTER-media-and-catalog-issues.md`.
**Seen on:** production API `https://web-api.tekzo.com.bd/api/v1`

## Problem

The admin panel shows a primary logo, shop banner and info banner for the brand **AIKO**. Every public API endpoint returns those fields as `null`. The website has no image to show, so the brand logo on AIKO product pages is empty and the brand banner falls back to the default image.

| Endpoint | AIKO fields returned |
|---|---|
| `GET /brands` | `primary_logo: null`, `shop_banner: null` |
| `GET /all-brands` | `primary_logo: null`, `shop_banner: null` |
| `GET /brand/aiko/products` | `logo: null`, `info_banner: null` |
| `GET /product/aiko-a770-grh78dw-770w-bifacial-solar-panel` | `brand.primary_logo`, `secondary_logo`, `shop_banner`: all `null` |

The API's response cache is not the cause: these responses had `x-response-cache: MISS`, so they were built fresh from the database.

A brand edited the same day works correctly. **Fitbit** returns its new files on every endpoint, for example `…/media/salamat-innovation/v2/9051/FITBIT.webp`. So the problem affects only some brands, most likely those whose images were stored in a way the API no longer reads after the move from AWS to DigitalOcean.

### Reproduction

```bash
curl -s https://web-api.tekzo.com.bd/api/v1/brand/aiko/products | jq '.data | {logo, info_banner}'
# { "logo": null, "info_banner": null }

curl -s https://web-api.tekzo.com.bd/api/v1/brand/fitbit/products | jq '.data | {logo, info_banner}'
# both are https://web-api.tekzo.com.bd/media/salamat-innovation/v2/… URLs
```

## What to check

1. **Where the admin panel reads AIKO's images from, and where the API reads them from.** They are probably different fields or tables, for example a media/attachments table for the new uploads and an old URL column for the API.
2. **Every brand, category and product** with a `null` image in the API but an image in the admin panel. This is unlikely to be the only one. A query that lists records whose media exists but whose API URL is empty would find them all.
3. **After fixing,** re-save the affected brands, or run a one-off script, so the API returns their URLs.

## Cache refresh after media changes (both teams)

The website caches catalog data until it is told to refresh.

- **Website (done 11 December 2026):** a refresh of type `brand`, `category` or `product` now clears every cached page that shows catalog data. Before this, a brand refresh did not reach product pages, so Fitbit product pages kept the old logo after the new one was uploaded.
- **Backend (please confirm):** every admin save that changes images must call the website's refresh endpoint:
  - brand logo or banners: `POST /api/revalidate` with `{ "type": "brand", "slug": "<brand-slug>" }`
  - category image: `{ "type": "category", "slug": "<category-slug>" }`
  - product images or variant images: `{ "type": "product", "slug": "<product-slug>" }`

  Brand saves already call it: the brand pages updated within minutes. Please check product and category saves too, especially uploads of variant images.
- **Keep uploading to a new URL each time,** as now (`/v2/<id>/<file>`). The website's image optimizer keeps each URL for 31 days. If a file is ever replaced at the same URL, the old picture stays visible on the website for up to a month.

## How to check the fix

- [ ] `GET /brand/aiko/products` returns `logo` and `info_banner` URLs.
- [ ] `GET /product/aiko-a770-grh78dw-770w-bifacial-solar-panel` returns `brand.primary_logo`.
- [ ] Those URLs load in the browser.
- [ ] The query from step 2 returns no other records.
- [ ] After the brands are re-saved, `www.tekzo.com.bd/product/aiko-a770-grh78dw-770w-bifacial-solar-panel` shows the AIKO logo.
