# Backend request: New Arrivals page

**For:** the backend developer. **Date:** 28 December 2026.
Checked against the dev API (`192.168.68.63:8000`) and the public API (`web-api.tekzo.com.bd`), reading only.

The New Arrivals page has a new design. It works with today's API, but some parts are switched off or simplified until you can add what is below. **Paths and field names marked "suggested" are only proposals.** Choose your own and tell us.

## 1. What exists today

| Feature | Status | What we saw |
|---|---|---|
| Sections by status, each with its own total | Partly | `stock=in_stock` gives a total. `stock=out_of_stock` also counts the coming-soon products (129, of which 8 are coming soon). `stock=upcoming` and `is_upcoming=1` are ignored |
| "Notify me" before launch | Missing | No endpoint; `/notify-me` answers 404 |
| "Tell me when it's back" | Missing | No endpoint |
| Products chosen for the four parcels | Missing | We take the first four in-stock products |
| Main colour of a product | Missing | We read it from the photo on our server |
| Cut-out photos | Exists | All 42 photos we checked have a transparent background |
| Data for the compare window | Exists | Price, status, category and points are in the list |
| "Which one would you pick?" | Exists | Uses the same list; nothing needed |
| 3D models (GLB) | Missing | No field. Not needed for this design |
| Length of TEKZO Care | Missing in the list | Only `is_care`. The design says "TEKZO Care, 1 year"; we show "TEKZO Care available" |
| Launch date | Not seen | Not in the list, nor in the coming-soon product we opened |

## 2. How the page gets its data

```
POS saves a product -> your webhook -> POST /api/revalidate -> we clear the tag "new-arrival-products"
Visitor -> our server -> GET /new-arrival-products?page=1                      (kept until the webhook)
                      -> GET /new-arrival-products?page=1&stock=out_of_stock   (kept until the webhook)
Tap on "Buy now", the heart or quick view -> browser -> GET /product/{slug}    (for the variants)
          -> POST /customer/carts or POST /customer/wishlists                  (signed-in customers)
```

What we assume:

- The list has the newest products first, and 12 per page.
- A coming-soon product has `is_upcoming: true` and `is_stock: false`. Its price is the expected price.
- Any change of stock, price or launch status calls the webhook. The page stays old if it doesn't.

## 3. Requests

### A. Launch and restock alerts (blocks both alert buttons)

**Why:** "Notify me" and "Tell me when it's back" are the main buttons of 8 of the first 12 products. Until this exists the live site shows "See details" instead, because we never say something was saved when it was not.

**Suggested:** `POST /stock-alerts`, for guests and signed-in customers.

```json
{ "product_id": 2573, "variant_id": null, "type": "launch", "phone": "01712345678", "email": null }
```

| Field | Rule |
|---|---|
| `product_id` | Required, must exist |
| `variant_id` | Optional; must belong to the product |
| `type` | `launch` or `restock` |
| `phone`, `email` | A guest must send one of them. For a signed-in customer, use the account's own and ignore these |

Answer `201`:

```json
{ "data": { "id": 91, "product_id": 2573, "type": "launch", "created_at": "2026-12-28T10:00:00Z" } }
```

| Case | Answer |
|---|---|
| The same alert already exists | `200` with the existing one, so a second tap is harmless |
| Wrong phone, email or type | `422` with `errors` per field |
| Unknown product | `404` |
| `restock` for a product in stock, or `launch` for one already launched | `409` with a message we can show |
| Too many tries | `429`; please limit guests by IP address and phone |

Also useful:

- `GET /customer/stock-alerts` (suggested), so a customer sees "We'll notify you" on every device.
- `DELETE /customer/stock-alerts/{id}` (suggested), to stop an alert.
- Send each alert once. Please tell us which channel you will use (SMS, email or both), so the button's message is right.

### B. A status filter for coming-soon products (can ship later)

**Why:** each section should show its own total and its own next page. Today page 1 is split by status in our code.

**Suggested:** `GET /new-arrival-products?stock=upcoming`, with the same answer as now. `stock=out_of_stock` would then leave the coming-soon products out.

Also suggested, in every answer of this endpoint:

```json
{ "data": { "data": [], "pagination": {}, "counts": { "in_stock": 295, "upcoming": 8, "out_of_stock": 121 } } }
```

An unknown `stock` value should answer `422`, not the full list.

### C. Products for the parcels (can ship later)

**Why:** marketing may want to choose what is in the four boxes.

**Suggested:** `is_parcel` (boolean) and `parcel_order` (number) on each item, set in the POS. We use at most four, and only products in stock. Without them we keep today's rule.

### D. Three fields in the product list (can ship later)

| Suggested field | Why |
|---|---|
| `default_variant_id`, `variant_count` | "Buy now" and the heart need a variant. Today each tap first loads the whole product |
| `accent_color`, such as `"#a5d8c8"` | A colour chosen by staff instead of one read from the photo |
| `care_months` | To write "TEKZO Care, 1 year" |

### E. Launch date (can ship later)

**Suggested:** `expected_launch_date` (ISO 8601 date or `null`) in the list and in `GET /product/{slug}`.

## 4. Faults to look at

| What | Details |
|---|---|
| `/search-products` answers 500 on the dev API | Seen on 28 December 2026 |
| `seoData.availability` of a coming-soon product is `OutOfStock` | Suggested: `PreOrder` when it can be booked, otherwise leave it out |

## 5. One question

`POST /customer/carts` now gets `purchase_point` from every "Add to cart" and "Buy now", as the product page always did. Until now the pop-up on product cards left it out. **Do you use the value we send, or your own?** Your own would be safer, because a browser can send any number.
