# Used phones and gone products: what we built, and what we need

**For:** the backend developer. **Date:** 30 December 2026.
Answers your "SEO fixes for used phones and product pages" of 29 December. Checked against the public API (`web-api.tekzo.com.bd`), reading only.

**Status:** parts 1 to 7 are built and tested, but not deployed yet. Part 8 (canonical test) waits, as you asked.

## 1. What we need from you

| # | Request | Why |
|---|---|---|
| A | Refresh all product pages at the start of each month | Titles contain the month. **First needed on 1 January** |
| B | Confirm that the POS calls us in the four cases in part 3 | Otherwise pages keep old prices, counts and addresses |
| C | Send `null` when a used phone has no warranty | The site now prints "Official Warranty: no" |
| D | Nothing yet: "Notify me" for used models | It needs the stock alert endpoint we asked for on 28 December |

### A. The month in product titles

New products now have titles such as `Redmi 15 Price in Bangladesh December 2026`. The website keeps the answer of `GET /product/{slug}` until you call `/api/revalidate`; it never expires by itself. A product nobody edits would still say "December 2026" in January.

**Request:** on the 1st of each month, just after midnight Bangladesh time, make one call:

```
POST https://www.tekzo.com.bd/api/revalidate
{ "secret": "<REVALIDATION_SECRET>", "type": "product" }
```

- Leave `slug` out. The call then covers every product, category, brand, offer and used-phone page.
- Make sure the API already returns the new month when you call.
- The pages are not all loaded at once. Each one asks you again after its next visit, and that first visitor may still see the old title.

If you already do this, please tell us.

### C. Warranty text of used phones

`official_service_warranty` is `null` for 137 of the 141 used phones we read. These four have a text that is not a warranty:

| Model | Unit id | Value | On sale |
|---|---|---|---|
| `iphone-15-pro` | 232 | `"no"` | Yes |
| `iphone-17` | 233 | `"no"` | No |
| `iphone-12-pro` | 183 | `"n/a"` | No |
| `iphone-15` | 129 | `"o"` | No |

We show any text as a warranty. The unit's page even answers "Does this used iPhone 15 Pro have a warranty?" with "Yes. no".

**Request:** send `null` for these, and for any similar value staff may type. A real warranty text should stay as it is.

**Question:** your description for used models says "Check battery health, condition and **warranty** for each phone". Almost no used phone has one. Should the word stay? The shop is still confirming its warranty answer.

## 2. How the website uses your new fields

### `GET /pre-owneds/{slug}/products`

| Field | What we do with it |
|---|---|
| `preOwneds` | The main list. When `available_count` is `0`, every card is marked "Sold" |
| `recently_sold` | "Recently sold" section under the list; hidden when empty |
| `available_count` | "2 available" next to the heading. `0` switches the page to "Sold out right now" |
| `lowest_price` | "From ৳39,000", and `lowPrice` in the structured data. `null` hides both |
| `sold_count` | Not used |
| `seoData.title`, `seoData.description` | Shown unchanged; only "TEKZO" at the end of a title is removed, because our layout adds it |
| `battery_health` | A number gets one `%`. A text such as `"n/a"` is shown as it is. `null` hides the line |

`available_count` must stay a number. If it is missing, we show no count and do not say "sold out".

For a sold-out model we also read `GET /pre-owneds/grouped?page=1&per_page=48` and link to up to six models in stock, the closest names first. We use `product.slug`, `product.name` and `total_available`.

### `GET /product/{slug}` with status 404

```
Visitor -> /product/iphone-15-pro -> our server -> GET /product/iphone-15-pro
                                                <- 404 { "data": { "redirect_to": "/used-device/iphone-15-pro" } }
Visitor <- 308 (permanent) to /used-device/iphone-15-pro
```

- `redirect_to` must be a path on our site that starts with one `/`. Anything else, or `null`, gives the normal 404 page.
- It should point to a page that opens. We do not check the target.
- `/product/iphone-x` goes to `/categories/iphone` in one step. The API sends this itself, so it works without the nginx rule too.

## 3. When the POS must call `/api/revalidate`

We keep these answers until you call. Please call **after** the data has changed, and write the slug with the same capitals as in the API.

| What happened | `type` | `slug` |
|---|---|---|
| A used phone is added, sold, returned, edited or repriced | `used-device` | The model, such as `iphone-13` |
| A product is switched off or deleted | `product` | The product |
| A product is switched on again | `product` | The product |
| A product's price, name or stock changes | `product` | The product |

What goes wrong without the call:

- **Used phone sold:** its model page still offers it, with the old count and lowest price.
- **Product switched off:** its page stays open and never redirects.
- **Product switched on:** visitors are still redirected, for up to about an hour.

We tested the last two cases with a production build and a test API: after the call, the page changed on the very next visit, in both directions.

**Question:** do you already call us in all four cases? Switching several products off at once, as on 6 December, matters most.

## 4. What we checked on the live API

We read all 40 used models on 30 December: 12 have stock, 28 are sold out.

| Check | Result |
|---|---|
| `available_count` equals the units on sale | Correct for all 40 |
| `lowest_price` equals the cheapest unit on sale | Correct for all 40 |
| Site name in a model title | None left |
| Product names | `iphone-se` is written "iphone SE", so its title is "Used iphone SE Price in Bangladesh". Please ask staff to change it to "iPhone SE" |
| `redirect_to` for `iphone-x`, `iphone-15-pro` and an unknown slug | Category, used page, `null` |
| Battery health | 24 of the 141 phones have none (`null`). One phone on sale is below 80%: `iphone-14-pro`, id 35, with 76% |

## 5. Your open points

| Your request | Answer |
|---|---|
| Does `useStockAlert` work for used models? | No. It is a demo that saves only in the visitor's browser, so we left the button out. The endpoint is request A in `new-arrivals-alerts-and-sections.md`. For used phones it must also accept a model without a unit, because the visitor waits for any unit |
| FAQ on the model page | Live with two answers after our next deploy: battery health and delivery. Warranty, returns, EMI and checking a phone wait for the shop |
| Robots tag on 404 pages | Only `noindex` is left |
| Canonical test (part 8) | Not started. We will choose the models together after this release |
