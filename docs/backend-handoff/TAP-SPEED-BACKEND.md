# Mobile tap speed (INP): your part and ours

**For:** the backend developer and whoever manages Cloudflare. **Updated:** 24 December 2026.

Google marks our mobile site as "Failed" because of one number: the time between a tap and the screen reacting (INP). It is **381 ms** and must be **200 ms or less**. It is an average of real visitors over 28 days.

**No new API is needed, and no API answer has to change its format for this.** Most of the work is in the frontend and has started. We can release without waiting for you.

## Who does what

| Part | Who |
|---|---|
| Page start-up, sliders, filters, search, login, when tracking scripts run | Frontend (in progress) |
| 1. Cloudflare's bot script | Cloudflare |
| 2. Storing public pages at Cloudflare | Cloudflare |
| 3. `/blogs` without `content` | Backend |
| 4. Sending purchases to Meta and TikTok from the server | Backend (already in progress) |

## 1. Cloudflare's bot script (most important for this number)

Cloudflare adds its own script to every page (`/cdn-cgi/challenge-platform/.../main.js`). On a slowed-down test phone it blocked the live site for **225 to 333 ms** while the page was loading. A tap in that moment has to wait. We can't change this from the code.

| Your plan | Please do |
|---|---|
| Super Bot Fight Mode or Enterprise | Security Settings → bot traffic → turn **JS detections** off. The other bot protection stays on |
| Free Bot Fight Mode | The script can't be turned off separately ([Cloudflare docs](https://developers.cloudflare.com/cloudflare-challenges/challenge-types/javascript-detections/)). **Don't turn bot protection off for this.** Tell us that this is your plan, and we decide together |

Check: the page source of `https://www.tekzo.com.bd/` no longer contains `challenge-platform`.

This replaces section 4 of `PAGESPEED-AND-API.md`, where we called it optional.

## 2. Store public pages at Cloudflare

The full rule is in section 2 of `PAGESPEED-AND-API.md`. It doesn't change the tap time itself, but it makes the first content appear sooner (now 1.8 s, of which about 0.7 s is waiting for the server).

## 3. `/blogs` without `content`

Details are in section 1 of `PAGESPEED-AND-API.md`. Measured again today: 2.6 MB for 12 posts, of which 2.5 MB is `content`.

## 4. Purchases from the server

Nothing new to build; see `SEO-TRACKING-AND-ARCHITECTURE.md`. Once your Meta and TikTok sending is tested, marketing can decide whether some browser tags can go. That would make taps lighter still. Please don't switch real sending on before that agreement, or sales may count twice.

## Checked, nothing to do

`/settings`, `/sliders`, `/categories`, `/brands`, `/policies`, `/outlets`, `/flash-sales`, one product and one category page: each answered in 0.09 to 0.32 s with 1 to 44 KB.

Small optional improvement: in `/category/{slug}/products`, the same full `brand` object is repeated in every product and makes up 18 of the 22 KB of products. If you ever shorten it, tell us first, because the product cards read from it.

## Your reply

| # | Done? | Date | Notes |
|---|---|---|---|
| 1. Bot script (and which plan) | | | |
| 2. Public pages stored | | | |
| 3. `/blogs` without `content` | | | |
| 4. Server purchases | | | |
