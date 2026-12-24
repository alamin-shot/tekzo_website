# Flash sale deal tickets: build plan

**Goal:** `/flash-sale` shows one ticket section per running deal, and every deal timer on the site counts to the right moment.

**Spec:** `docs/superpowers/specs/2026-12-24-flash-sale-deal-tickets-design.md`

**Architecture:** The server joins `/flash-sales` (which products match the filters) with `/offers` and `/offer/{slug}/products` (which deal each product is in). Pure helpers group, sort and time the deals. Small client components handle only the countdown, the deal buttons, "Show all" and hiding an ended deal.

**Timing fixes added by the owner on 24 December:**

- The home page timer names the deal it counts for when several run, and moves to the next deal when that one ends. It always starts with the deal ending soonest.
- POS dates are read as Bangladesh time (UTC+6) everywhere: `/flash-sale`, home, `/shop/offer` and `/shop/offer/[slug]`.

## Constraints

- The owner does every `git add`, `commit` and `push`.
- Folder rules in `docs/context/ARCHITECTURE.md`; files of 100 lines or fewer; hooks hold all state.
- `sharp` must never reach the browser: nothing exported from `services/api/index.ts` may import it.
- Ticket text contrast is at least 4.5:1, on the countdown tiles too.

## Review focus

- A cached list still holds a deal that has ended: its products must not reappear under "More flash sale products".
- `/offers` fails: all products still show, in one grid without a timer.
- One deal's product list fails: its products still show, under "More flash sale products".
- A visitor's device is set to another time zone: the countdown is the same.
- The banner is missing, broken or grey: teal section, page still loads.

## Tasks

- [x] **1. Time.** `helpers/bangladeshTime.ts`: `parseBdTime(value: unknown): number | null`, `formatDealDay(ms)`, `formatDealEnd(ms)`, `splitTime(seconds)`, `shortTimeLeft(seconds)`. Use it in `FlashSaleCountdown`, `useCountdown` and `CountdownTimer`. Test: `tests/unit/bangladeshTime.test.ts`.
- [x] **2. Deals.** `helpers/FlashSale/deals.helpers.ts`: `toDeal(offer, productIds)`, `groupByDeal(products, deals, now)`, `isRunning(deal, now)`, `soonestDeal(deals, now)`, `maxDiscountPercent(products)`, `countProducts(deals, restCount)`. Test: `tests/unit/flashSaleDeals.test.ts`.
- [x] **3. Colours.** `helpers/FlashSale/bannerTheme.helpers.ts`: `themeFromPixels(rgb)`, `contrast(a, b)`. `services/media/bannerTheme.service.ts`: `getBannerTheme(url)`, cached per banner. Add `sharp` to `package.json`. Test: `tests/unit/bannerTheme.test.ts`.
- [x] **4. Loading.** `services/api/offers/flashSaleDeals.ts`: `getFlashSaleDeals(products)`. `services/api/offers/flashSalePage.ts`: `getFlashSalePage(filters)`, not exported from the barrel. Test: `tests/unit/flashSaleLoader.test.ts`.
- [x] **5. Page.** `Components/FlashSale/Deals/`: ticket, section, buttons, products. `CatalogLayout` takes an optional `titleSlot`. The page-wide timer is removed.
- [x] **6. Home timer.** `FlashSale.tsx` passes the running deals to the hero countdown.
- [x] **7. Check.** `tests/e2e/flashSale.spec.ts` with two deals in the fake API; types, lint, unit tests, production build; screenshots at 1440 and 390 px next to the mockups; add the new folders to `ARCHITECTURE.md`.
