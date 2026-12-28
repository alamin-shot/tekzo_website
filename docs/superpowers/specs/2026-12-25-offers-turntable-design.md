# Offers page: the spinning turntable

Date: 25 December 2026
Status: approved and built on 25 December 2026

## Why

`/shop/offer` cropped the wide offer banners, left most of the row empty with one or two offers, and showed nothing of what is inside an offer. The owner wants a page that looks different from `/flash-sale` and that customers want to play with.

## Scope

Only the "Latest Offers" section of `/shop/offer` changes. The banner, breadcrumb, page numbers, text, metadata, `/shop/offer/[slug]`, `/flash-sale` and the home page stay as they are. No backend change.

Approved look and motion: `.playwright-mcp/offers-page-mockups/spin/` (`plan.png`, `motion.mp4`, `preview.html`; not in git).

## What the customer sees

1. **Stage** in the offer's colour: name, product count, countdown, end time, and a turntable with up to 8 products, biggest discount first.
2. **Spin**: drag, swipe, arrow buttons, arrow keys, or click a product at the side. The product that reaches the front drops from its old price to the offer price while a huge "52% off" counts up. Clicking the front product opens it.
3. **Offer cards** under the stage. Choosing one makes its banner grow, its colour fill the stage, and its products come out.
4. **"See all 6 products"** opens the offer's page.

## Rules

- Offers ending soonest come first. An ended offer leaves by itself; if it was on the stage, the next one takes over.
- Prices, dates and links are in the server's HTML. Nothing important waits for an animation or a touch.
- The turntable wiggles at most three times, only on screen, and never again after the first touch.
- One product: no arrows, no hint. No products (or their request failed): the offer's banner stands on the stage. No discount: no percentage. No offers: a short message and a link to the shop.
- On a phone only the front product is large. Its neighbours are about 40% of its size and stand at the sides, however many products there are (`phoneX`, `phoneScale`).
- The stage never puts a colour behind a photo. A photo that can't be read (image server slow or down) is shown as it is; one with its own background gets round corners.
- "Reduce motion" on the customer's device: no spin, wiggle, count or curtain. Everything still works.

## Approaches considered

| Approach | Trade-off |
|---|---|
| Tickets, as on `/flash-sale` | Fast to build, but the owner found it too similar |
| **Turntable stage (chosen)** | Most interactive; shows one offer's products at a time, so the cards below always list every offer |
| Real 3D (three.js) | About 150 KB more script, and needs 3D models the POS does not have |

## Packages

Nothing to install. `framer-motion` (already used by the site) gives the spring and the flick speed; `sharp` (already used for banner colours) measures the photos. The curtain and the opening use the browser's own animations.

## Data flow

```
POS ──webhook──> clears tags "offers", "offer-{slug}"
                        │
SERVER (page.tsx)       ▼
  getOffers(page) ───────────────> /offers                      (cached)
        │ raw offers
        ▼
  getOfferStage(offers)            services/api/offers/offerStage.ts
        ├─ toDeal + isRunning + byEnd        dates as Bangladesh time, order
        ├─ getOfferProducts(slug) ──> /offer/{slug}/products    (cached, shared with /flash-sale)
        ├─ getBannerTheme(banner)            stage colours      (cached per picture)
        └─ getPhotoShape(photo)              empty edges to trim (cached per picture)
        │ StageOffer[]: only the fields the stage draws, 8 products per offer
        ▼
BROWSER (OfferStage)
  useLiveDeals ── running offers ──> useOfferSwitch ── offer on stage ──> StageScene (new for each offer)
                                          │ curtain                         │
                                          ▼                                 ▼
                                     StageCurtain                     useTurntable ── angle (motion value)
                                                                       ├─ every frame: styles only, no React render
                                                                       └─ front product changes: one small render
                                                                              └─> usePriceDrop writes the numbers
```

**Why it stays smooth**
- The angle never goes through React state. Each frame only sets `transform`, `z-index` and `filter` on at most 8 elements.
- Positions are fractions of CSS variables (`--rx`, `--ry`), so nothing is measured while spinning and resizing needs no script.
- The opening and the curtain animate only `transform` and `opacity`.
- The countdown re-renders only itself. The next offer's photos load before the curtain opens.

## Files

| Folder | Files |
|---|---|
| `src/app/styles/offers/` | `stage`, `turntable`, `controls`, `picker` (`.module.css`): loaded on this page only |
| `src/Components/Shop/Offer/` | `OfferStage.tsx`, and in `OfferStage/`: `StageScene`, `StageInfo`, `StageClock`, `TurntableItems`, `TurntableItem`, `StageControls`, `StageCurtain`, `OfferPicker`, `TimeLeft`, `NoOffers` |
| `src/hooks/Shop/Offer/OfferStage/` | `useOfferSwitch`, `useTurntable`, `useTurntableDrag`, `useStageInvite`, `usePriceDrop` |
| `src/helpers/Shop/Offer/` | `offerStage`, `turntable`, `curtain`, `photoShape`, `photoImage` (`.helpers.ts`) |
| `src/data/Shop/Offer/` | `offerStage.data.ts`: speeds and limits |
| `src/types/components/Shop/Offer/` | `offerStage.types.ts` |
| `src/services/` | `api/offers/offerStage.ts`, `api/offers/offerProducts.ts`, `media/productPhoto.service.ts` |

`flashSaleDeals.ts` and `deals.helpers.ts` only gain the word `export` on one function each.

## Build order

1. Helpers with unit tests (`tests/unit/offerStage.test.ts`, `turntable.test.ts`, `photoShape.test.ts`).
2. Services with a loader test (`tests/unit/offerStageLoader.test.ts`).
3. Styles and components, drawn by the server.
4. Hooks: spin, drag, price drop, curtain.
5. Browser tests (`tests/e2e/offers.spec.ts`), then screenshots, smoothness on a slowed-down processor, and the production build.
