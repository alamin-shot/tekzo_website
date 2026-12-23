# Backend handoff: SEO, tracking and how the storefront works

**For:** the backend developer (Laravel API at `web-api.tekzo.com.bd`) and whoever manages the server and Cloudflare.
**Date:** 23 December 2026. **Frontend:** Next.js 16.4.6, React 19, TypeScript.

Part 1 lists what we need, most urgent first. Part 2 is the tracking design. Part 3 explains how the storefront is built and how data moves through it, so nothing has to be guessed.

---

# Part 1. What we need

| # | Request | Why | Priority |
|---|---|---|---|
| 1 | Allow crawlers to read `/media/` | Google and Meta are told not to load any product image | **Today: 5 minutes** |
| 1b | Exempt our server from the 120 requests per minute limit | Whole pages fail when the site is busy or Google crawls it | **Today** |
| 2 | Allow `http://localhost:3100` in CORS on the dev API | Browser calls are blocked on our test port | **Today: 5 minutes** |
| 3 | Correct HTTP status codes | The site now depends on them for real 404 pages | High |
| 4 | Fix wrong or missing SEO data | Wrong titles in search results | High |
| 5 | Product identifiers (GTIN, MPN) | Google Shopping and Meta catalogue matching | High |
| 6 | Server-side tracking (Part 2) | Faster mobile pages, more accurate conversions | High |
| 7 | `updated_at` on more lists | Google learns which pages changed | Medium |
| 8 | Policy decisions | Our pages contradict each other | Medium |

## 1. `robots.txt` on the API domain blocks every image

`https://web-api.tekzo.com.bd/robots.txt` currently returns:

```
User-agent: *
Disallow: /
```

All product photos, share images and brand logos are served from `https://web-api.tekzo.com.bd/media/...`. This file tells Googlebot, Google's image crawler and Meta's crawler not to fetch any of them. It can cause missing images in Google results, "image not crawlable" problems in Merchant Center, and missing pictures when a product link is shared on Facebook.

Replace it with:

```
User-agent: *
Allow: /media/
Disallow: /
```

In Laravel this is `public/robots.txt`. If Cloudflare or Nginx generates the file, change it there. API endpoints stay blocked, which is right.

**Done when:** `curl https://web-api.tekzo.com.bd/robots.txt` shows the `Allow` line, and purging it from the Cloudflare cache is confirmed. Also check that no Cloudflare bot rule challenges `Googlebot`, `Googlebot-Image`, `facebookexternalhit` or `meta-externalagent` on `/media/*`.

## 1b. The rate limit can take pages down

The live API answers with `X-RateLimit-Limit: 120`, counted per IP address and per minute. Product, category and brand pages are built by **our one server**, so without an exemption all visitors and Googlebot share the same 120 requests. One uncached product page uses about four of them.

What happened when the limit was reached:

- **Before:** the page showed "No Products Found" with status 200, and could stay cached that way for up to an hour. Our crawl of the live site saw this kind of empty page on `/brands/nodizz` and `/brands/movr`, although the API returns both brands. We believe the limit is the cause; your logs can confirm it.
- **Now:** the page answers with an error instead, so Google does not index an empty page. The visitor still does not see the product, so the limit itself must be fixed.

What we need:

1. Requests with a valid `X-Internal-Token` skip the per-IP limit, or get a very high one.
2. For the per-visitor limits (OTP, order tracking), count by the `X-Client-IP` header when the token is valid.
3. Confirm that production has the same token on both sides: `INTERNAL_API_TOKEN` in the Next.js environment.

**Done when:** this, run from anywhere with the real token, prints no `429`:

```
for i in $(seq 200); do curl -s -o /dev/null -w "%{http_code}\n" -H "X-Internal-Token: $TOKEN" https://web-api.tekzo.com.bd/api/v1/brands; done | sort | uniq -c
```

## 2. CORS for port 3100 on the dev API

We run all local tests on port 3100. On 23 December the dev API (`192.168.68.63:8000`) returned `Access-Control-Allow-Origin` for `http://localhost:3000` but **not** for `http://localhost:3100`, so the browser blocks the direct calls listed in section 3.3.

In `config/cors.php`, add it next to the existing origin, keep `supports_credentials` as it is, then run `php artisan config:clear`:

```php
'allowed_origins' => [
    // keep the origins already here
    'http://localhost:3000',
    'http://localhost:3100',
],
```

**Done when:** this prints the header:

```
curl -s -D- -o /dev/null -H "Origin: http://localhost:3100" http://192.168.68.63:8000/api/v1/popup-dialogs | grep -i allow-origin
```

## 3. HTTP status codes

Until now an unknown product showed an empty page with status 200, which Search Console reports as a "Soft 404". The storefront now follows the API's status:

| API answers | Storefront does |
|---|---|
| `200` | Shows the page |
| `404` | Shows our "not found" page with status 404. **Google removes the page.** |
| `429`, `5xx`, timeout | Keeps the last good cached copy if there is one, otherwise shows an error page |

This applies to:

- `GET /product/{slug}`
- `GET /brand/{slug}/products`
- `GET /category/{slug}` and `GET /category/{slug}/products`
- `GET /policies/{type}`

So please make sure of the following:

- **Never return 404 for a temporary problem.** Use 503 or 429.
- **A brand or category that exists but has no products returns 200** with an empty list.
- **A filter that matches nothing returns 200** with an empty list. It does today; please keep it.
- **A deleted product returns 404.** If it has a replacement, tell us and we will add a redirect.
- **An out-of-stock product stays 200.** Do not unpublish it: it would lose its ranking.
- **When a product, brand, category or policy is created, call the webhook** (section 3.5). Otherwise a visitor who opened the address too early can leave a cached 404 for up to an hour.

## 4. SEO data to correct

| Where | Problem | Needed |
|---|---|---|
| Product "VOLTME Hako 600W" | Its SEO title, SEO description and long description belong to "VOLTME Revo 30 Duo CC" | Correct text |
| 13 of 499 products checked | SEO title does not closely match the product name | Review. The likely cause is copying a product without changing its SEO fields |
| News page | `seoData` is `null` | Title, description, share image. We show fallback text for now |
| 184 pages | Title longer than about 65 characters, so Google may cut it | Shorten; warn in the admin above 60 |
| 378 pages | Description longer than about 165 characters | Shorten; warn in the admin above 155 |
| 150 pages | Description shorter than 70 characters | Write a real one |

Suggested admin rule: when a product is duplicated, clear its `seoData`.

**New optional field: `settings.seoData.shareImage`.** `settings.seoData.ogImage` is the logo at 640×147. Meta needs at least 200×200 and recommends 1200×630. We now use our own 1200×630 image. If you add `shareImage` (absolute URL, 1200×630, JPG or PNG), the storefront will use it automatically.

## 5. Product identifiers

Please add these to `GET /product/{slug}`:

```json
{
  "gtin": "0194253401234",
  "mpn": "MTP03ZP/A",
  "variants": [{ "id": 15978, "sku": "SI-228821005", "gtin": "0194253401234", "mpn": null }]
}
```

- `gtin` is the barcode (EAN or UPC) on the box: digits only, sent as a **string** so leading zeros survive. Use `null` when unknown. Never invent one, because Google can disapprove products for wrong GTINs.
- Values usually differ per variant, so the variant fields matter most.
- `sku` needs no work. An earlier version of this document said some were empty; that came from our own test cart, not from the API.
- The Meta and Google catalogue feeds must use the **same product ID** as the website events. Today the site sends the numeric product `id` as `item_id`, and the page tag `product:retailer_item_id` has the same value. **Please tell us which ID your catalogue feed uses.** If it is the SKU or variant ID, we will change the website to match.

## 6. `updated_at` for sitemaps

The sitemaps now give Google a "last changed" date only when the API provides a real one. We have it for products, brands, categories and blogs. Please add `updated_at` (ISO 8601) to each item of:

- `GET /policies`
- `GET /offers`
- `GET /outlets`
- `GET /pre-owneds`

It should change only when the content changes, not on every view or stock sync.

## 7. Policies that need one answer

The storefront publishes these values to Google in structured data. Please confirm them with the business owner:

| Topic | Found | We publish |
|---|---|---|
| Return window | Return policy says 15 days, exchange policy says 14 | 15 days, free, by courier or in store |
| Delivery charge | ৳70 inside Dhaka, ৳120 outside, free from ৳1,000 with conditions | "At most ৳120" |
| Delivery time | 1–2 business days to prepare; 2–3 days in Dhaka, 3–5 outside | 1–2 days plus 2–5 days |
| Opening hours | Outlet API: 10:00–22:00, closed Wednesday. Instagram: 11–9 | The outlet API value |

The first three are fixed text in `src/lib/seo/merchantPolicies.ts`. Tell us when a policy changes. Opening hours follow `GET /outlets` automatically.

---

# Part 2. Tracking on the server instead of in the browser

## 2.1 The goal, and its limit

Today the visitor's phone downloads and runs the Google, Meta, TikTok, Clarity and Bing scripts. In one lab comparison of the live homepage, blocking third-party tags cut main-thread blocking time from about 1,600 ms to about 290 ms. It was a single noisy run, but the size of the effect is clear.

The goal: the browser sends **one small event**, the server sends it on to every platform, and the browser only receives a short confirmation.

Not everything can move:

| Tool | Move to server? | Reason |
|---|---|---|
| Meta events | **Yes**: Conversions API | Built for this |
| TikTok events | **Yes**: Events API | Built for this |
| Google Analytics 4 | **Yes**, through the server container | The browser still sends one Google request |
| Google Ads conversions | **Mostly** | Needs `gclid`, captured in the browser |
| Meta and TikTok cookies (`_fbp`, `_fbc`, `_ttp`) | Created by us or the server container, then passed along | Needed for good matching |
| Microsoft Clarity | **No** | It records the screen, so it must run in the browser. Keep it for a sample of visitors or remove it |
| Cloudflare beacon and challenge scripts | **No** | Switched on in Cloudflare. Turn off what is not used |

## 2.2 What runs today

```
Page action ─► window.dataLayer.push({...})      (typed, one entry point: src/tracking/dataLayer.ts)
                     │
                     ▼
        Google Tag Manager in the browser         (loads 6 s after the page has loaded)
                     │
   ┌─────────┬───────┼──────────┬─────────┐
   ▼         ▼       ▼          ▼         ▼
 Meta     TikTok  Google Ads  Clarity   server container
 Pixel    Pixel                         server.tekzo.com.bd (running: /healthy returns 200)
```

Events the website pushes today:

| Event | When | Main fields |
|---|---|---|
| `view_item` | Product page opened | `value` (regular price), `items[]` |
| `add_to_cart` | After the cart API succeeds | `value`, `items[]` |
| `add_to_wishlist` | After the wishlist API succeeds | `value`, `items[]` |
| `begin_checkout` | Checkout opened with items | `value`, `items[]` with `item_sku`, `item_variant` |
| `purchase` | Order success page, once per invoice | `transaction_id` = `invoice_number`, `value`, `shipping`, `coupon`, `items[]`, `user_data` |
| `web_vitals`, `gtm_idle` | Technical | Speed measurements |

The weak point is `purchase`. It fires only if the customer returns to the success page and stays until GTM has loaded. A customer who pays with bKash and closes the tab is never counted.

## 2.3 The target

```
BROWSING EVENTS (view_item, add_to_cart, begin_checkout ...)
Browser ── one Google tag ──► server.tekzo.com.bd ──┬─► GA4
                              (server container)    ├─► Meta Conversions API
                                                    ├─► TikTok Events API
                                                    └─► Google Ads

PURCHASES (must never be lost)
Checkout ─► Laravel saves the order + tracking data
                 │  order confirmed or payment verified
                 ▼
            Queued job ─► server.tekzo.com.bd or the platform APIs directly
                 │
                 └─ retries, and a log row per platform
```

- **Browsing events** go through the server container you already have. This is container configuration, not Laravel code.
- **Purchases** come from Laravel, because only the backend knows an order is real.

## 2.4 What we ask the backend to build

**A. Accept an optional `tracking` object** on `POST /customer/checkouts` and `POST /customer/gust-buy-now`. The storefront does **not** send it yet. We will add it once you confirm the format.

```json
{
  "tracking": {
    "fbp": "fb.1.1766480000000.1234567890",
    "fbc": "fb.1.1766480000000.AbCdEf",
    "ttp": "2abc...",
    "ttclid": null,
    "gclid": null,
    "ga_client_id": "1234567890.1766480000",
    "ga_session_id": "1766480000",
    "source_url": "https://www.tekzo.com.bd/checkout",
    "user_agent": "Mozilla/5.0 ...",
    "consent": true
  }
}
```

Every field may be missing or `null`. **Bad tracking data must never fail an order:** ignore it and continue. Store it with the order. For the visitor's IP, use the header the storefront already forwards (section 3.4), not the connecting IP, which is our own server.

**B. Send the purchase from a queued job** when a cash-on-delivery order is placed, or when an online payment is verified. Decide this once with marketing and keep it the same on every platform. Never send it inside the checkout request, or the customer waits for Meta.

| Field | Value |
|---|---|
| Event ID | `purchase.{invoice_number}`: exactly this, on every platform |
| Value | Grand total as a number, for example `118500.00` |
| Currency | `BDT` |
| Items | Product ID (see section 5 of Part 1), quantity, unit price paid |
| Phone, email, name, city | Normalised, then SHA-256 hashed, as each platform requires |
| `fbp`, `fbc`, `ttp`, IP, user agent | **Not** hashed |
| Event time | When the order was placed |

Phone example for Meta: `01712-345678` becomes `8801712345678`, then SHA-256 in lowercase hex.

**C. Prevent double counting.** While the browser tag and the server both send purchases, Meta and TikTok join the two copies only when **event name and event ID** both match. We will add the same `event_id` to the browser event. GA4 uses `transaction_id` instead, so send GA4 purchases from **one** place only.

**D. Keep a log table**: `invoice_number`, `platform`, `event_id`, `status`, `response`, `attempts`, `sent_at`, with a unique key on `platform + event_id` so a retry can never send twice.

**E. Keep secrets on the server.** The Meta access token, TikTok token and GA4 API secret belong in the backend `.env`. Never put them in an API response, and never in a `NEXT_PUBLIC_` variable, because those are visible to everyone.

**F. Refunds and cancellations:** send a GA4 `refund` with the same `transaction_id`.

## 2.5 Order of work

1. Backend: accept and store `tracking`.
2. Frontend: send `tracking`, add `event_id` to the browser events.
3. Backend: send purchases to Meta and TikTok in **test mode** (both have a test event code). Compare with real orders for a few days.
4. Marketing: set up Meta, TikTok and Ads in the server container.
5. Only when the numbers match: remove the Meta and TikTok browser tags in GTM. **This is the step that makes the site faster.**

**Done when:** backend purchases equal real orders for 7 days, Meta Events Manager shows the browser and server events as deduplicated, and the browser tags are gone.

## 2.6 Privacy

- Send customer data only for visitors who have not refused tracking, and only what is listed above.
- Update the privacy policy to say that order data is shared with Meta, TikTok and Google for measurement.

## 2.7 Questions for you

1. Who has access to the server container, and which tags are already in it?
2. Does the backend already send anything to Meta or TikTok? If so, with which event ID?
3. Is a queue worker (Horizon or Supervisor) running in production?
4. Which ID does the catalogue feed use: product ID, variant ID or SKU?

---

# Part 3. How the storefront works

## 3.1 The big picture

```
Visitor ─► Cloudflare ─► Next.js server ─► Laravel API ─► Database
               │              │
               │              └─ keeps finished pages and API answers in its cache
               └─ caches images, CSS and JS (HTML is not cached at Cloudflare today)
```

The Next.js server builds the HTML, so Google gets complete pages without running JavaScript. The browser then makes only the interactive parts work. There is no direct POS link: anything from the POS reaches us through your API.

## 3.2 How the code is organised

| Folder | Holds |
|---|---|
| `src/app/` | Routes. Page files run on the server only |
| `src/app/**/_components/` | Parts and metadata belonging to one route |
| `src/Components/` | Shared interface parts, by feature |
| `**/hooks/` | All client state and effects. Components only draw |
| `src/lib/api/` | One function per API read, by domain. **Pages never call `fetch` themselves** |
| `src/lib/http/` | The fetch wrappers: headers, tokens, errors |
| `src/lib/seo/` | Structured data, sitemaps, canonical addresses |
| `src/stores/` | Shared client state (Zustand): counters, compare, dashboard |
| `src/tracking/` | The single entry point for analytics events |
| `src/config/` | Environment values and feature switches |
| `src/proxy.ts` | Runs before each page: old-address redirects and login checks |

Rules we follow: TypeScript strict mode, files of about 100 lines, one job per file, logic in hooks, and API values treated as unknown until checked, so an unexpected `null` does not break a page.

## 3.3 The four ways data is requested

| Path | Who calls the API | Used for | Cached? | Login |
|---|---|---|---|---|
| **A** | Next.js server | Products, categories, brands, content | Yes, until your webhook | No |
| **A′** | Next.js server | Dashboard, login, contact form | No | Cookie turned into `Bearer` token |
| **B** | Browser → our `/api/client-fetch` → API | Cart, wishlist, address, orders, checkout | No | Our server adds the token |
| **C** | Browser → API directly | Search, districts and areas, guest cart details, compare, invoices, popup | No | No. **Needs CORS** |

The login token is in an `httpOnly` cookie, so JavaScript on the page cannot read it. That is why logged-in calls use path B.

Without a login, path B allows only these endpoints:

- `/customer/guest-checkout-config`
- `/customer/gust-phone-verify-request`
- `/customer/gust-phone-verify`
- `/customer/gust-buy-now`
- `/customer/gust-repay`
- `/customer/gust-check-coupon`
- `/order-tracking`
- `/customer/warranty-claims`

If you add a guest endpoint, tell us, or it will return 401 from our side.

## 3.4 What every response should look like

- Success is `{ "data": ... }`. Errors are `{ "message": "..." }` with the right status.
- Always JSON, even for errors. An HTML error page cannot be read.
- Prices are **numbers**. Dates are ISO 8601.
- Image addresses are absolute `https://` URLs.
- Slugs do not change after publishing. If one must change, tell us so we can redirect the old address.

Our server sends `X-Internal-Token` when it is configured, so you can exempt it from rate limits (Part 1, section 1b). `next build` also requests many pages quickly. On paths where we know it, we forward the visitor's IP in the `X-Client-IP` header. Trust that header only when the internal token is valid.

## 3.5 Caching, and why the webhook matters

API answers on path A are kept until you tell us they changed. **If the webhook is not called, customers keep seeing the old price.** Finished pages also refresh about every hour, but they reuse the cached answers.

```
Admin saves a product
   ─► Laravel commits to the database
   ─► POST https://www.tekzo.com.bd/api/revalidate
        { "secret": "<REVALIDATION_SECRET>", "type": "product", "slug": "galaxy-s26-ultra" }
   ─► Next.js clears the related data
   ─► the next visits get fresh data
```

Accepted `type` values:

| Group | Types |
|---|---|
| Catalogue | `product`, `brand`, `category`, `categories`, `featured-products`, `shop`, `offer`, `coupon`, `gift-product`, `review` |
| Content | `slider`, `settings`, `policies`, `reel-video`, `news`, `blog`, `faq`, `used-device`, `outlet`, `popup-dialog` |
| SEO text | `page-seo`, with the page key as `slug` |
| Everything | `all` (refreshes pages; prefer a specific type) |

- Call it **after** the database commit, from a queued job with retries.
- Send the slug with its exact spelling and capitals.
- When a slug changes, call it for the old and the new one.
- `200` means done, `401` a wrong secret, `400` an unknown type.

## 3.6 One product page, start to finish

1. A visitor or Googlebot opens `/product/galaxy-s26-ultra`.
2. `src/proxy.ts` checks for old addresses to redirect.
3. If a finished page less than an hour old is cached, it is sent immediately.
4. Otherwise the server reads the product, related products, reviews, settings and policies through `src/lib/api/`, from its cache where possible.
5. It writes the title, description, canonical address, Meta tags and Google structured data from `seoData` and the variants.
6. The browser shows the page, then activates the gallery, variant choice and cart.
7. `view_item` is pushed to the data layer. GTM loads later and picks it up.

## 3.7 One order, start to finish

1. **Add to cart.** Logged in: `POST /customer/carts` through path B. Guest: saved in the browser.
2. **Checkout.** Districts and areas come through path C. Guests confirm their phone by OTP when the configuration requires it.
3. **Submit.** `POST /customer/checkouts`, or `POST /customer/gust-buy-now` for guests.
4. **Pay.** For online payment or bKash you return `url` and we send the customer there. Otherwise we open the success page.
5. **Return.** The customer lands on `/order/successful?invoice_number=...`.
6. **Track.** `purchase` is pushed once per invoice. Part 2 moves this to the backend.

## 3.8 Pages Google should find

| Sitemap | Built from |
|---|---|
| `/sitemap.xml` | Index of the five below |
| `/static-pages-sitemap.xml` | A fixed list |
| `/shop/sitemap.xml` | `GET /products` |
| `/categories/sitemap.xml` | `GET /categories` |
| `/brands/sitemap.xml` | `GET /brands` |
| `/content-sitemap.xml` | `/blogs`, `/pre-owneds`, `/offers`, `/policies`, `/outlets` |

These lists must contain **only published items**: everything in them is offered to Google. If one of these endpoints fails, that sitemap answers 503 and Google tries again later.

## 3.9 Hidden for now

The affiliate programme is switched off in the storefront (`src/config/features.ts`). Its code is kept, its pages return 404 and nothing links to it. No backend work is needed until we restart it.
