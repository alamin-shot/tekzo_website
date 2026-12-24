# Flash sale page: one ticket per deal

Date: 24 December 2026
Status: approved and built on 24 December 2026

## Why

The POS can run several offers at once. `/flash-sale` mixes all their products into one grid with one timer, so customers can't tell which product belongs to which deal. The timer is also wrong for some of them: it shows the end of the 12.12 deal (31 Dec, 1:47 AM) above Anker products whose deal ends at 6:35 PM.

## Goal

Every product sits under its own deal, next to that deal's banner, dates and countdown, on desktop and mobile.

Not part of this work:

- The home page flash sale section keeps its look. The owner later added its timer to this work: it names the deal it counts for, and moves to the next deal when that one ends.
- `/shop/offer` and `/shop/offer/[slug]` keep their look. Their timers now read Bangladesh time too.
- The product card stays as it is.
- No POS or backend change is needed.

## Approaches considered

| Approach | Trade-off |
|---|---|
| **A. Deal tickets (chosen by the owner)** | All deals visible on one page, clearest separation. Longest page. |
| B. Deal tabs | Shorter page, but the other deals' products are hidden until tapped. |
| C. Side card | Matches the home page, but the banner is small and only three products fit per row. |

Approved look: `.playwright-mcp/flash-sale-mockups/option-a-desktop.png` and `option-a-mobile.png`. That folder is not in git.

## What the customer sees

Top to bottom:

1. The current flash sale banner, breadcrumb, page title and filter bar. The single page-wide timer is removed.
2. **Deal buttons**: "All deals" with the product count, then one button per deal with its banner thumbnail, name and time left. "Sort by" stays on the right.
3. **One section per deal**, each in its own colour:
   - A ticket: the banner on the left, a tear line, and a stub with the deal name, product count, biggest discount, countdown, a progress line, and the start and end times. On mobile the stub sits under the banner.
   - The deal's products in the usual cards: 4 per row on desktop, 2 on mobile.
   - "Show all 11 products" when the deal has more than 8 products on desktop or 4 on mobile.
4. The current "Learn more" text.

## Rules

- **Order:** the deal ending soonest is first. If two end together, the one that started later is first.
- **Deal buttons:** tapping one scrolls to that deal. The row stays in view while scrolling and marks the deal on screen. With only one deal running, the row shows only the product count and "Sort by".
- **A deal ends:** its section and button disappear when its countdown reaches zero, without a reload.
- **A product in two deals** appears in both sections and counts once in the page total.
- **Search, filters and sort** apply to every section. A deal with no match is hidden, along with its button. If no deal has a match, the current "no products found" message shows.
- **Colours** come from the deal's banner. Text on the ticket always has at least 4.5:1 contrast. If a colour can't be read from the banner, the section uses TEKZO teal.
- **Missing banner:** the ticket shows the deal name on the section colour.
- **Missing end time:** the ticket shows no countdown or progress line.
- **Long names** wrap to two lines on the ticket and are cut with "…" on the button.
- **A flash sale product that matches no deal** goes in a last section, "More flash sale products", without a timer, so nothing goes missing.
- **No deals running, or the offers request fails:** the page shows the flash sale products in one plain grid without a timer.

## Data

Checked on the live API on 24 December 2026.

| Need | Source | Finding |
|---|---|---|
| Which products match the filters, in order | `GET /flash-sales` | Search, price, brand and sort work. Returns products from all running deals, but `offer` describes only one of them. |
| Running deals | `GET /offers` | Title, slug, banner, `start_at`, `end_at`. 12 per page. |
| Products of a deal | `GET /offer/{slug}/products` | Ignores filters and sort, so use it only to learn which products belong to the deal. 12 per page by default, 48 at most (`per_page=48`). |

- A deal's section holds the products that are in both lists, in the order `/flash-sales` returned them.
- Read every page of a deal with more than 48 products, or some would land in "More flash sale products".
- `/offers` doesn't return the POS offer type, so a "campaign" can't be recognised directly. A deal gets a section only if the unfiltered `/flash-sales` list contains at least one of its products.
- Dates have no time zone. They are Bangladesh time and must be read as UTC+6 for every visitor.
- Use the existing `offers` and `offer-{slug}` cache tags, so a POS update refreshes the page as it does today.
- The dev backend allows 120 requests per minute. Deal lists must come from the cache, not be fetched again on every filter change.

## Quality limits

- Products are in the server's HTML, and the structured data still lists every product once.
- Products behind "Show all" are added when tapped. Rendering 100+ cards at once has crashed iOS browsers on the home page before.
- Deal names are `h2`; product names stay `h3`.
- The countdown doesn't make screen readers announce every second. Deal buttons work by keyboard. Scrolling is instant for people who prefer reduced motion.
- The page doesn't jump when countdowns start.

## Left to the builder

- File layout, following `docs/context/ARCHITECTURE.md`.
- How the banner colour is worked out. It must run on the server and be cached per banner. `sharp` is not listed in `package.json`; using it directly means adding it there.
- Exact spacing and the sticky row's position, matched to the mockups.

## How we check it

- Unit tests: grouping, a product in two deals, products with no deal, order, ended deals, UTC+6 dates, colour contrast and its fallback.
- In the browser on port 3100, desktop and mobile: none, one, two and four deals; filters that empty one deal and all deals; a deal reaching zero while the page is open.
- The dev backend had one running offer on 24 December, so the multi-deal cases need sample data or more offers there.
- Type check and production build pass.
