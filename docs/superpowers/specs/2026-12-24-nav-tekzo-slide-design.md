# TEKZO slides to the active nav item

**Goal:** the TEKZO pill and the curved cut-out in the bottom bar glide together to the item of the page you are on. On phones the active icon melts into TEKZO.

**Rules**
- It starts on click, before the page has loaded, and changes direction smoothly when another item is clicked mid-way.
- Pages under an item count as that item (`src/data/Navbar/NavShell/navSections.ts`). Pages without an item leave TEKZO in the middle, over Home.
- Desktop account, wishlist and bag icons are too close together for the cut-out: the icon turns orange and TEKZO rests in the middle. The phone Menu button opens a panel, so TEKZO never goes there.
- TEKZO itself always links to Home. Reduced motion: it jumps instead of gliding.
- Nav colours keep winning over dark mode extensions (`.site-nav` in `globals.css`).

**How:** JavaScript finds the item, and writes `--nav-x` and a few attributes once per move. CSS (`src/app/styles/nav-slide.css`) does all the motion, with `transform` and `opacity` only.

**Approaches considered**
- *A wide strip with the cut-out in its middle, moved behind a rounded window* (chosen): one transform, nothing is repainted while it moves.
- *Animating `mask-position` on the bar*: less markup, but the browser repaints the bar on every frame.
- *CSS anchor positioning*: no JavaScript measuring, but older iPhones don't support it.
