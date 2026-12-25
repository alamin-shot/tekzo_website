# Agreed with the backend

From the backend's replies of 23 December 2026.

| Part | Backend | Website |
|---|---|---|
| Order key | Ready, not live | Not built. Release only after the backend says it is live |
| Refresh token | Ready, not live | Not built. Release only after the backend says it is live |
| `tracking` object | Live | Built: `src/tracking/orderTracking.ts` |

## Order key (`Idempotency-Key`)

A header on `POST /customer/gust-buy-now` and `POST /customer/checkouts`. A UUID, at most 255 characters, remembered for at least 2 days.

| Case | Answer |
|---|---|
| Same key, same order (cash on delivery) | 200, same invoice number, no second order |
| Same key, online payment still open | 200, same payment `url` |
| Same key, payment failed or cancelled | 200, new payment `url` for the same order |
| Same key, already paid | 200 with `invoice_number`, `access_token`, `grand_total`, **no `url`**: open the success page |
| First request still running | 409: wait about 2 seconds, send again with the same key |
| Same key, other order data | 422 |
| Order refused (validation, coupon, stock) | The key is free again |

- Make a new key when the form or the cart changes, and after an order is placed. Keep it only to retry the same order.
- Signed-in customers: the cart is on the server, so an old key after a cart change **returns the old order**.
- A different `tracking` object in a retry is fine.
- `/api/client-fetch` must forward the header.

## Refresh token

Login, register and social login also return `refresh_token` and `expires_in` (seconds). `POST /auth/refresh` with `{ "refresh_token": "..." }` returns the same four fields.

- `access_token` lives 30 days, `refresh_token` 90 days. Our cookie lasts 7 days, so customers are signed out early.
- A refresh token works once: save the new one from every answer. The old one still works for 30 seconds, for a second tab. Used later than that, the sign-in ends.
- 401 means log in again; don't retry. Limit: 10 renewals per minute for one token.
- Keep it in an `httpOnly` cookie and renew on the Next.js server only.
- Customers who are signed in today get one at their next login.
- Logout ends that sign-in. Changing the password ends all other devices; resetting it ends all.

## `tracking` object

On the same two order endpoints. Every field may be missing or `null`:

```json
{
  "tracking": {
    "fbp": "fb.1.1766480000000.1234567890",
    "fbc": "fb.1.1766480000000.AbCdEf",
    "ttp": "2abc...",
    "ttclid": null,
    "gclid": null,
    "ga_client_id": "1234567890.1766480000",
    "ga_session_id": "1766480000",
    "source_url": "https://www.tekzo.com.bd/checkout",
    "user_agent": "Mozilla/5.0 ..."
  }
}
```

- `consent` is the visitor's answer in the cookie banner (`src/tracking/consent.ts`). After "Accept" we send `consent: true` with the fields above. After "Decline" we send only `{ "consent": false }`. While the question is still open we send the fields without `consent`: the backend reads that as "unknown" and still reports the order. We never send a yes that nobody gave.
- The IDs come from the cookies of the tags, so they are missing when a visitor blocks the tags. `source_url` has no query, because that can hold personal data. A tracking problem never stops an order.
- The browser's purchase event has `event_id` = `purchase.{invoice_number}`, the same as the backend's. The purchase tags in Google Tag Manager still use a random ID until marketing switches them to the data layer variable `event_id`. Event names must match too: `Purchase` for Meta, `PlaceAnOrder` for TikTok (the backend's change to this name is not deployed yet). The names in the browser are set in Google Tag Manager, not in our code. If marketing renames the TikTok event to `Purchase`, the backend must change on the same day.
- The backend sends TikTok purchases 10 minutes after the order, so TikTok can merge the two copies. Allow for that when comparing.
- Use the numeric product ID.
- GA4 purchases stay in the browser until a switch date is agreed.
- Order of work: release `tracking`; marketing changes the purchase tags; backend sends purchases in test mode; compare with real orders for 7 days; only then remove the Meta and TikTok browser tags in GTM. That last step is what makes the site faster.
- Clarity can't move to the server.
