# Featured Products page: claw machine, grid and scale

Date: 28 December 2026
Page: `/featured-products`. Unchanged: top banner, breadcrumb, title row with search, "Learn More", footer, bottom menu.
Shared cards, dialogs and compare list: see `2026-12-28-new-arrivals-redesign.md`.

## Decisions

| Question | Decision | Why |
|---|---|---|
| 3D | Machine and scale are modelled in 3D once and saved as transparent WebP layers in `public/featured/` (188 KB together). CSS moves them | Live 3D costs about 137 KB more script on every phone, before any model |
| Packages | None added | |
| Every drop catches | Yes; no misses, limits or prizes | It is a way to look around, not a game of chance |
| What is in the claw | The first 8 featured products in stock | |
| Rows in the machine | The first product under the claw, in front; low ones in front of tall ones | Nothing hides, and no cut-off edges show when one is lifted |
| Search and sort | In the address (`search`, `sort_by`); they hide both scenes | Links can be shared, Back works |
| Pre-order card | Booking money, the full price under it, "Pre-order" and "Buy now" | |
| What the scale weighs | Full prices only, never booking money | |
| Who can be weighed | The first type with two or more products. Phones are the categories that share a parent | The API has no product type |
| Full compare | `/compare` with both products filled in | That page exists |
| "TEKZO Care available" | Not "TEKZO Care" | It is a paid extra |

## Data flow

```
SERVER page.tsx -> getFeaturedPage(params)      services/api/product/featuredPage.ts
    |- /featured-products                       cached, tag "featured-products"
    |- /categories                              only without search or sort
    |- /product/{slug}                          only when searching, for the brand; at most 24
    `- getProductLooks(photos)                  sharp, cached per photo
BROWSER
  Claw   useClaw (steps), useClawSteer (keys, joystick, finger), useGrabbed (sessionStorage)
  Scale  useScale (two products), useFullCompare
  the grab dialog, the picker, confetti and sound load on first use
```

## How the machine is drawn

- Every size follows `--k`, one unit of the drawing. The places of the layers are in `clawParts.data.ts`.
- The claw's position is the CSS variable `--x`; React only knows the step (`data-phase`) and the product under the claw. Nothing runs while the machine waits.
- The times in `STEP_MS` (`claw.data.ts`) and in `claw.module.css` belong together.
- A finger moving up or down on the machine scrolls the page (`touch-action: pan-y`). Keys work only while the machine has the focus.
- Reduced motion: a drop goes straight to the result, and the scale is tilted from the start.

The 3D source of the layers is not in the project. To change the look, add a picture of the same size under a new file name and point `clawParts.data.ts` or `scaleParts.data.ts` to it: optimized copies are cached by name.
