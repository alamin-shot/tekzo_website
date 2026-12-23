# Backend handoff: what is still open

**For:** the backend developer. **Updated:** 23 December 2026, after your reply 6 (cookie banner added).

Finished work has been removed from this file. Thank you for reply 6; everything in it works for us.

## 1. Open for you

| # | What | What we need |
|---|---|---|
| 1 | `Idempotency-Key` and refresh token | Tell us when they are live; we won't release our side before that |
| 2 | TikTok purchases as `PlaceAnOrder` | Tell us when this is deployed |
| 3 | Test mode for Meta and TikTok | Tell us when it starts, so we can compare it with real orders. We will allow for TikTok's 10-minute delay |

**New: the website now asks for cookie consent.** With our next release every order carries `tracking.consent`, as your reply 6 describes it. No change is needed from you.

- "Accept": `consent: true` with the IDs, as before.
- "Decline", or no answer yet: `{ "tracking": { "consent": false } }` and no other field. Please don't report these orders to Meta, TikTok or GA4.

From us: the invoice number of the first test order, after our next release.

Optional: `settings.seoData.shareImage`, a 1200×630 JPG or PNG. We use our own picture until it exists.

## 2. Open for other people

| Who | What |
|---|---|
| Staff | Barcodes: none of the 69 products we checked has one yet |
| Staff | Search descriptions: of the same 69 products, 27 are under 70 characters and 23 are over 165. Aim for 70 to 155 |
| Business owner | Returns are 15 days in the return policy, but exchanges are 14 days in the exchange policy |
| Business owner | The privacy policy should mention the cookie banner: visitors can accept or decline, and change it with "Cookie settings" at the bottom of every page |
| Marketing | Visits, sales and ad results in Google, Meta, TikTok and Clarity will drop after our next release, because only visitors who accept are counted. The real number of orders is in the admin |
| Business owner | Refunds take 3 days in the return policy, but 7 to 10 working days in the refund policy |
| Marketing | Keys for the backend. Meta: pixel ID, Conversions API token, test event code. TikTok: pixel code, Events API token, test event code. Send them privately, not in this file. Test mode can't start without them |
| Marketing | After our next release, in Google Tag Manager (`GTM-P2B3DNBX`): the purchase tags for GA4, Meta (`Purchase`) and TikTok (`PlaceAnOrder`) must take their event ID from the data layer variable `event_id`. Today they use a random one, so a sale sent by both the browser and the backend would count twice |
| Marketing | Whether to rename the TikTok purchase event from `PlaceAnOrder` to `Purchase` in the same edit. The backend reports that TikTok retires `PlaceAnOrder` in 2027 ([TikTok's page](https://ads.tiktok.com/resources/help/article/how-to-adopt-tiktoks-updated-standard-events?lang=en)). The old event's history does not move to the new name, so check the running campaigns first. Agree the day with the backend: both names must change on the same day |
| Marketing | Whether the server container (`server.tekzo.com.bd`) already sends purchases to Meta or TikTok. It probably does for Meta: the GA4 purchase tag passes Meta fields to it. Someone with access must check **before** real sending starts. If it does, one of the two must stop |
| Marketing | Which product ID the Google and Meta feeds use. The website sends the numeric product `id` |
| Marketing | Who has access to the server container (`server.tekzo.com.bd`) |
| Marketing, with both of us | The date to switch GA4 purchases from the browser to the server, so sales are not counted twice |

## 3. Please keep these as they are

**Status codes.** Google removes a page that answers 404, and the website passes your status on.

- 404 only when the item really does not exist. For a temporary problem, use 503 or 429.
- A brand, category or filter with no products answers 200 with an empty list.
- An out-of-stock product stays 200.
- This also applies to outlets, blog posts, blog tags, offers, jobs and used devices.

**Answers.** Always JSON: `{ "data": ... }`, or `{ "message": "..." }` with the right status. Prices are numbers, dates are ISO 8601, image addresses are full `https://` URLs.

**Webhook.** Call `/api/revalidate` when an item is created, changed or deleted, with the slug's exact capitals. If a slug changes, call it for the old and the new one, and tell us so we can redirect the old address.

**Lists.** `/products`, `/categories`, `/brands`, `/blogs`, `/pre-owneds`, `/offers`, `/policies` and `/outlets` contain only published items, because we offer all of them to Google.

**New guest endpoints.** Tell us when you add one that works without login. Our server blocks unknown ones with 401.
