# Backend and hosting: what is left for page speed

**For:** the backend developer and whoever manages Cloudflare. **Updated:** 24 December 2026.

The website's own part is done and goes out with the next frontend release. Nothing below blocks that release. Measured on the live site with read-only requests.

## 1. Backend: `/blogs` sends whole articles (most important)

`GET /blogs?page=1&per_page=12` returns about **2.6 MB**, and 99% of it is the `content` field. The list page does not show it.

The cause is pictures pasted into the article text as `data:image/...;base64`. The post `the-thinnest-foldable-ever-powered-by-next-gen-apple-intelligence` has 537 KB of picture data in its text, and `iphone-18-series-the-biggest-generational-leap-in-years` has 30 KB.

| # | Please do | Check |
|---|---|---|
| 1 | Leave `content` out of `/blogs`. Keep it in `/blogs/{slug}` | The 12-post answer is under 50 KB |
| 2 | When an article is saved, upload pasted pictures to the media folder and put their `https://` address in the text. Do the same once for existing posts | No `content` contains `data:image` |

Until then the website removes `content` itself and keeps the short list until your `blogs` webhook arrives. Please keep sending that webhook.

## 2. Cloudflare: store the other public pages too

`/categories/*` pages are already stored at Cloudflare and answer in about 0.06 s. The other pages show `cf-cache-status: DYNAMIC`, so every visit goes to our server: 0.12 to 0.5 s from Dhaka, and longer from abroad, where PageSpeed may test from.

Please extend the same cache rule to: `/`, `/product/*`, `/brands`, `/brands/*`, `/shop`, `/shop/*`, `/blog`, `/blog/*`.

- **Keep the time short**, 1 to 5 minutes. Cloudflare does not get our webhook, so a new price can appear late by that much.
- **Set the Edge TTL to "Ignore cache-control header and use this TTL".** Cloudflare then also removes cookies from stored pages ([Cloudflare docs](https://developers.cloudflare.com/cache/concepts/cache-behavior/)).
- **Skip stored pages when the `auth_token` cookie is present** (signed-in customers).
- **Keep the full query string** in the cache key: filters, sorting and page numbers depend on it.
- **Never store** `/checkout`, `/login`, `/register`, `/dashboard/*`, `/order/*` or `/api/*`.

Check: open a page twice with `curl -I`. The second answer shows `cf-cache-status: HIT`.

## 3. Pictures: only a check after the release

Resized pictures move from `/_next/image?...` to `/images/optimized.webp?...`. Cloudflare stores `.webp` addresses by default, so no new rule should be needed. Old addresses keep working.

- After the release, request one picture address twice. The second answer should show `cf-cache-status: HIT`.
- If nginx serves `*.webp` files from disk itself, `/images/optimized.webp` must still go to the Next.js server.
- Any rate limit or firewall rule written for `/_next/image` should also cover `/images/optimized.webp`.

## 4. Optional: Cloudflare's bot script

Cloudflare adds `/cdn-cgi/challenge-platform/scripts/jsd/main.js` to our pages. In our tests it lowered Best Practices from 100 to about 80 and kept the phone busy for about 0.3 s. PageSpeed itself does not always receive it.

- With Super Bot Fight Mode it can be turned off: Security Settings → JS detections.
- With the free Bot Fight Mode it can't be turned off separately ([Cloudflare docs](https://developers.cloudflare.com/cloudflare-challenges/challenge-types/javascript-detections/)). Leave it on in that case, because bot protection matters more than this score.
