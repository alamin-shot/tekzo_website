# Purchase points after an order: what we need

**For:** the backend developer. **Date:** 30 December 2026.

After an order, the website now shows a short popup with the points it earned. The popup is built and tested, but **it stays hidden until the API sends the number**.

**Answered 30 December 2026.** Both fields are built, tested and waiting to go live. In short: points are added when staff set the order to **Complete**, per piece, for guests too, and are not taken back after a return. The Elite Status page now uses `elite_progress.next` as its goal.
**Website, after the API change is live:** stop sending `purchase_point` to `POST /customer/carts`, then place the test order in section 3.

## 1. Request: two fields

Add these to `data` of `GET /customer/recent-order`:

| Field | Type | Meaning |
|---|---|---|
| `earned_points` | number | Points this order gives the customer. `0` or `null` when there are none, for example for a guest without an account |
| `points_credited` | boolean | `true`: already in the customer's balance. `false`: given later, for example after delivery |

```json
{ "data": { "invoice_number": "…", "earned_points": 150, "points_credited": false } }
```

| Answer | What the customer sees |
|---|---|
| `150`, `true` (or the second field is missing) | You earned 150 points! |
| `150`, `false` | You'll get 150 points after delivery |
| `0`, `null` or missing | Nothing |

- It shows once per order in a browser tab, for 4 seconds.
- While an online payment is still `Initiated`, the website waits.
- We do not calculate the number from `purchase_point`, because we do not know your rules for quantity, coupons or cancelled orders.

## 2. Questions about how points work

1. When are points added: when the order is placed, when it is paid, or when it is delivered?
2. Are they per piece? Does buying 2 of a 50-point product give 100?
3. Are they taken back when an order is cancelled or returned?
4. Do guests get points, for example when they later register with the same phone number?
5. **Do you use your own `purchase_point`, or the one the browser sends?** `POST /customer/carts` receives it from us. A browser can send any number, so please use your own. We asked this on 28 December too.
6. `POST /customer/checkouts` and `/customer/gust-buy-now` do not receive points from us. Is that right?
7. In `/customer/profile`, is `elite.point` the points for the customer's **current** tier or for the **next** one? The Elite Status page uses it as the goal. If it is the current tier, that page shows 100% too early. `elite_progress` on the dashboard has a separate `next`.

## 3. A test we can only do with you

Place one test order from a signed-in account and note `total_points` in `/customer/profile` before the order, after it, and after delivery. Then cancel a second order and check again. We only read public data, so we have not confirmed that points reach a balance.
