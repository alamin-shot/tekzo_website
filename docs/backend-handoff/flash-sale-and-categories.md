# Flash sale and categories: how the website uses your data now

**For:** the backend developer. **Date:** 28 December 2026.
Answers your question in "Banners of New Arrivals and Featured Products from the POS", part 5. Checked against the public API (`web-api.tekzo.com.bd`), reading only.

## 1. Short answers

| Your question | Answer |
|---|---|
| Was the `FlashSaleCategory` section removed on purpose? | Yes. It was taken off the homepage on 19 April 2026 (commit `e2d7a898`, "updated flashsale section"). The flash sale has since been redesigned without it. |
| Can "Coming Soon" and "Four Card" leave the POS? | Yes, both. No page shows `comingSoonBanner` or `fourCardBanners`. |
| And "New Feature"? | **Please keep it.** `/new-arrival-products` now uses `newFeatureBanner.image`, as you described. This is built and tested, but not deployed yet. |
| Featured Products banner | Connected, live after our next deploy. While the picture answers 404 we show the standard banner. After the upload the new one appears by itself. You don't need to tell us. |

## 2. Which slider types the website shows

| Field in `GET /sliders` | Where it shows |
|---|---|
| `sliders` | Homepage, large slider at the top |
| `banners` | Homepage, under the category icons |
| `flashSellBanner` | Homepage flash sale: `heading` is the title, `image` a faint background. `url` is not used |
| `threeCardBanners` | Homepage, above the featured products |
| `homePageLargeBanner` | Homepage, featured products section |
| `newFeatureBanner` | `/new-arrival-products`, after our next deploy. `url` is not used |
| `comingSoonBanner`, `fourCardBanners` | Nowhere |

## 3. How the flash sale works now

**`/flash-sale`** has one section per offer, each with its own banner, dates, countdown and products.

1. `GET /flash-sales` gives the products, with the visitor's search, filters and sorting.
2. `GET /offers` gives the title, banner, `start_at` and `end_at` of each offer.
3. `GET /offer/{slug}/products?per_page=48` tells us which products belong to which offer. We read every page.

An offer gets a section only when at least one of its products is in `/flash-sales`. We read the dates as Bangladesh time (UTC+6). A section disappears when its `end_at` passes.

**The homepage** shows the first 12 products of `/flash-sales` whose offer is still running, in your order, and a countdown to the offer that ends soonest.

**Caching (from our next deploy).** Type `offer` on `/api/revalidate` clears these answers at once, as before. New: they also refresh by themselves after 10 minutes. That is about 10 extra requests every 10 minutes. If a request fails, we keep the last good answer.

## 4. How the categories work now

| Page | Data |
|---|---|
| Homepage, category icons | `GET /categories` (`logo`, `name`, `slug`) |
| `/categories` | `GET /category-products`: every category with two products, plus `seoData` |
| `/categories/{slug}` | `GET /category/{slug}` and `GET /category/{slug}/products` (8 per page, with filters) |

## 5. What we need from you

### A. Does the POS call us when an offer starts or ends? (urgent: 31 December, 1:47 AM)

After our next deploy, the flash sale lists hide ended offers and refresh by themselves. **Every other page still depends on your call:** product, category, brand and shop pages keep the old offer price until you call us. The first offers end on 31 December:

| Offer | Ends |
|---|---|
| 12.12 Mega Deal (`1212-mega-dil-puro-disembr-jurei`) | 31 December, 1:47 AM |
| Oraimo Kitchen & Home Fest (`oraimo`) | 31 December, 11:38 AM |
| Anker Mega Deals (`anker-mega-deals`) | 31 December, 6:35 PM |

43 of the 54 flash sale products are only in these three offers.

**Request:** call `/api/revalidate` with type `offer` and the offer's `slug` when an offer starts and when it ends, for example from a scheduled job. Do it after `/flash-sales` and the product prices have changed. If you do this already, please tell us.

**Question:** after an offer ends, which price does an order get if the visitor's page still shows the offer price?

### B. Smaller points

| # | What we saw | Request |
|---|---|---|
| 1 | `/flash-sales` ignores `limit`, `page` and `per_page`: all 54 products come every time. Search, brand, category, stock, price and sorting work | Support `limit`. The homepage needs only 12 |
| 2 | 5 flash sale products have no discount (`final_price` equals `regular_price`): ids 1047, 1049, 1053, 2374 and 192 | Ask staff whether they should have one |
| 3 | The `flash_sell` slider (id 55) links to `/shop/offer/tech-drop-up-to-70-off`; that offer answers 404 | Nothing breaks, because we don't use the link. Staff can clear it |
| 4 | The pictures of `comingSoonBanner` (id 33) and all four `fourCardBanners` (ids 56 to 59) answer 404 | Nothing, if you remove both types |
| 5 | `/category-products` has 103 categories, `/categories` has 95. Missing there: `mobile-and-tablets`, `Tablets`, `Power-Bank`, `home-appliances`, `sound-and-audio-system`, `wifi-and-networking`, `bags-and-travel`, `gaming` | Is this on purpose? |

## 6. Fixed on our side

All of these go live with our next deploy. You don't need to do anything for them.

- The homepage flash sale now removes the products of an ended offer. Before, only `/flash-sale` did.
- The homepage now counts offers ("5 deals live"). It showed the number of products, 54.
- `/categories` now shows the `banner` of all 103 categories. Before, only the first half had them.
- `/categories` now uses `tags`, `title` and `description` from `seoData` for search engines and shared links.
- The fallback banner of `/flash-sale` now uses your media address instead of the closed CloudFront one.
- `/categories` still shows every category on one page, but its HTML went from about 2 MB to 0.6 MB. It needs nothing new from the API.
