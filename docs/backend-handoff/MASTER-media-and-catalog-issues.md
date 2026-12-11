# Master report: catalog images after the AWS → DigitalOcean move

**Date:** 11 December 2026
**Scope:** the whole production catalog, `https://web-api.tekzo.com.bd/api/v1`
**From:** website (frontend) team
**Replaces:** `brand-media-null-after-migration.md` (that problem is now fixed; see 2.1)

## 1. Summary

We checked every image field the website shows. **The move to DigitalOcean is almost complete:**

| What | Count | Image URLs on DigitalOcean (`/media/salamat-innovation/v2/…`) | Missing (`null`) |
|---|---|---|---|
| Products (listing image) | 1,932 | 1,931 | **1** |
| Brands (logo, secondary logo) | 104 | 104 | 0 |
| Brands (shop banner) | 104 | 101 | **3** |
| Categories (logo) | 86 | 86 | 0 |
| Product detail, sample of 80 (brand, gallery, variant images) | 791 fields | 791 | 0 |

- No image still points to AWS (CloudFront or S3).
- No image uses plain `http`, a relative path or an unknown host.
- A random sample of 25 image URLs all loaded (HTTP 200, `image/*`).
- No variant in the sample is missing an image.

The problems people saw (old or missing brand logos on product pages) had two causes. Both are now fixed, see section 2. Section 3 lists what remains for the backend.

## 2. Fixed

### 2.1 AIKO brand images were `null` (backend data): fixed

On 10 December, every endpoint returned AIKO's logo and banners as `null`. They now return URLs:

```
logo:        …/v2/9049/aiko-(2).webp
info_banner: …/v2/9048/AIKO-(1).webp
```

The live product page `/product/aiko-a770-grh78dw-770w-bifacial-solar-panel` shows the logo.

### 2.2 Product pages kept old brand logos (website cache): fixed in the website

The website caches catalog data until the backend calls `POST /api/revalidate`. Each product's cached data includes its brand's logo and banner. A `brand` refresh used to clear only brand pages, so product pages kept the old logo. For example, `google-fitbit-air` kept the old black-background JPEG `…/v2/2927/fitbit.webp`.

**Website change:** a refresh of type `brand`, `category` or `product` now clears every cached page that shows catalog data: product pages, shop, categories, brands, featured, new arrivals, flash sale, refurbished and used devices.

### 2.3 Missing images broke pages (website): fixed in the website

When the API sent `null`, about 100 image spots rendered an empty image (a broken-image icon). An image from a host the website doesn't allow would crash the page. All images now go through one check: a missing or unknown image shows a neutral placeholder. On product pages, a missing brand logo shows the brand name instead.

## 3. Backend work

### 3.1 Fill in the missing images (data)

| Type | Slug | Field | API value now |
|---|---|---|---|
| Product | `portable-mini-air-cooler-fan-with-humidifier` | `product_image` | `null` |
| Brand | `ccit` | `shop_banner` | `null` |
| Brand | `non-brand` | `shop_banner` | `null` |
| Brand | `pandora` | `shop_banner` | `null` |

Upload the images in the admin panel, or say if these are meant to stay empty. `non-brand` probably is. The website shows a placeholder or the default banner for these until then.

### 3.2 Call the website refresh on every image change (required)

The website does not update cached pages by itself. Every admin save that changes an image must call:

```
POST https://www.tekzo.com.bd/api/revalidate
{ "secret": "<REVALIDATION_SECRET>", "type": "<type>", "slug": "<slug>" }
```

| Admin action | `type` | `slug` |
|---|---|---|
| Brand logo or banners | `brand` | brand slug |
| Category image | `category` | category slug |
| Product image, gallery or **variant images** | `product` | product slug |
| Slider | `slider` | none |
| Settings (site logo) | `settings` | none |

Brand saves already do this: brand pages updated within minutes on 10 December. **Please confirm product saves, category saves and variant-image uploads do too.** If one doesn't, that page keeps the old picture until the next deploy.

### 3.3 Always upload to a new URL (rule to keep)

Uploads currently get a new path each time (`/v2/<new-id>/<file>`). Keep it that way. The website's image optimizer keeps each image URL for 31 days. If a file is ever replaced at the **same** URL, visitors keep seeing the old picture for up to a month, and a refresh won't help.

### 3.4 Old AWS-era files are still served (decide)

Old files like `…/v2/2927/fitbit.webp`, the previous Fitbit logo, are still downloadable even though nothing points to them. That's harmless. If storage matters, delete files no record uses, but only after 3.2 is confirmed, so no cached page still points to them.

### 3.5 Brand assignment of Fitbit products (business decision)

`google-fitbit-air` belongs to brand **fitbit**, not **google**. Searching on `/brands/google` doesn't find Fitbit products. This is correct for the current data. If Fitbit should appear under Google, that's a data change (a parent brand, or reassigning the products), not a bug.

## 4. How to check

- [ ] 3.1: the four records return image URLs (or you've confirmed they stay empty).
- [ ] 3.2: change a product's variant image in the admin panel. The product page shows it within a minute, with no deploy.
- [ ] 3.2: change a category image. `/categories/<slug>` shows it within a minute.
- [ ] 3.3: re-upload an image. The API returns a new URL, not the old one.

## 5. How we measured

A read-only script on 11 December 2026 called `/brands`, `/all-brands`, `/categories`, every page of `/shops` (1,932 products, 48 per page) and the detail endpoint for a random sample of 80 products. It sent at most ~80 requests per minute to stay under the API limit. It sorted every image value by host and path, and loaded a sample of the URLs.
