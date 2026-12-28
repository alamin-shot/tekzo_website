# New Arrivals page: parcels, torch and new cards

Date: 28 December 2026
Page: `/new-arrival-products`. Unchanged: top banner, breadcrumb, title row, filter bar, "Learn More", footer, bottom menu.

## Order of work

1. Fix the bugs found in the audit (next section).
2. Shared parts in `Components/Showcase/`, so the Featured Products page can use them.
3. The page: data, sections, parcel scene, torch scene, pick game, progress.
4. Check at 1920, 1440, 1024, 768 and 390 px; keyboard, reduced motion, guest and signed in; every page that uses a changed part.

## Bugs fixed first

| Bug | Fix |
|---|---|
| Buy Now went to checkout even when adding failed | Stays in the dialog and says what went wrong |
| Buy Now sent no `add_to_cart` event | One function (`addVariantToCart`) adds, tracks and updates the count, for every button |
| Cart dialog left out `purchase_point` | The dialog and the new cards share one request body, with the same fields as the product page (which keeps its own code) |
| API failure looked like "No Products Found" | Its own message with "Try again", and `noindex` while it lasts |
| Filtered page 2 named itself as main address | `pagedCanonical` / `pagedTitle`, the project's rule |
| Coming-soon products marked `OutOfStock` for Google | `PreOrder` when bookable; no availability when not |
| Same product twice in compare | The store ignores a product it already holds |
| Cart dialog: no role, Escape, focus trap or names | `useDialogFocus` |

`/search-products` answering 500 on the dev API is a backend fault: reported in the handoff file.

## Decisions

| Question | Decision | Why |
|---|---|---|
| Packages | None added | three.js + React Three Fiber is about 150 KB more script on a phone; the boxes are plain CSS 3D. framer-motion, Zustand, sharp and lucide are already here and current |
| Parcels | CSS 3D, drawn by the server | Visible before any script. No "WebGL failed" case, no still image to keep in step |
| Torch | One scene under a dark layer with a hole; only the layer's `transform` moves | The browser never repaints the phones |
| Shared state | Zustand, not Redux | The project has no Redux |
| Large styles | CSS modules in `app/styles/new-arrival/` | Project rule; loaded by this page only |
| Font | The site's Switzer | The mock-up's font would be another download |
| "In your bag" | "Added to cart" | Owner's request |
| Buy now on a card | One buyable variant: adds it, then the button leads to checkout. More: opens quick view to choose | As in the video |
| Which products are in the parcels | First 4 in-stock products of page 1 | Automatic until the backend offers a choice |
| Colour behind a product | One of 9 fixed tints, matched to the photo on the server; by product number when the photo isn't read yet | No colour field in the API |
| Compare | Own list of up to 4 on this page; two can be opened on `/compare` | `/compare` can only hold two |
| "Show the next 12" | A link to page 2 | Works without script, and Google can follow it |

## Data flow

```
POS --webhook--> clears tag "new-arrival-products"
SERVER page.tsx
  getArrivalPage(page, filters)            services/api/product/arrivalPage.ts
    |- /new-arrival-products?page=1        cached
    |- /new-arrival-products?stock=out_of_stock   cached; only for the default view
    `- getProductLook(photo)               sharp, cached per photo, at most 350 ms per visit
  -> ArrivalProduct[]: only the fields the cards draw
  -> default view: scenes + three sections | filtered, sorted, page 2+: one grid
BROWSER
  small client leaves: Buy, Compare, Save, Alert, Quick view
  stores/showcase.store.ts   open dialog, message, saved items
  stores/compareTray.store.ts   compare list
  dialogs, confetti and sound load on first use
```

A photo not measured in 350 ms gets a fallback tint; the measuring finishes in the background for the next visitor. So the first visit after a deploy is not slower.

## Speed rules

- Names, prices and buttons are in the server's HTML.
- Animations use `transform` and `opacity`, except the tape (one number, for about a second).
- Scenes pause off screen and in hidden tabs. Pointer values go straight to CSS variables, never through React.
- Photos keep `sizes`; nothing below the first screen loads early. Every scene has a fixed shape: no layout shift.

## Alerts (Notify me / Tell me when it's back)

There is no backend for these. Switch: `NEXT_PUBLIC_STOCK_ALERTS` in `config/features.ts`.

- `off` (production default): the button becomes "See details", or "Pre-book" for a bookable product.
- `mock` (default in `npm run dev`): the designed flow, kept in the browser, and the message says it is a demo.

Request for the backend: `docs/backend-handoff/new-arrivals-alerts-and-sections.md`.

## Phones

One parcel at a time, chosen from the row of finds. Two cards per row. Torch shelf in two rows of four, with the found card below. No hover-only actions: wide cards always show quick view on touch; small cards leave it out on phones, where a tap opens the product page. Targets at least 44 px.
