# Backend update: floating cart (mini cart above the WhatsApp button)

**Required backend changes: none.** The feature works with the current API.

## What the frontend uses

| Who | Source | Fields read |
|---|---|---|
| Signed-in shopper | `GET /customer/carts` (existing, same call as the My Bag page) | `data.cartItems[].id`, `quantity`, `product.name`, `product.image`, `maxRetailPrice`, `discountType`, `discountAmount` |
| Guest | browser `localStorage["cart"]` (no API) | `productName`, `productImage`, `variantPrice`, `quantity` |
| Delete button (signed in) | `DELETE /customer/carts/{id}` (existing, same call as the My Bag page) | none |
| Delete button (guest) | removes the row from `localStorage["cart"]` (same as the checkout page) | none |

The mini cart reloads only when the shopper adds or removes an item, or opens the bubble. It doesn't poll.

## Optional improvements (nice to have, not blocking)

1. **Send the unit price after discount** in each cart item, for example `finalPrice`. The frontend currently recalculates it from `maxRetailPrice`, `discountType` and `discountAmount` with the same rule as the My Bag page. A server value would keep every screen in agreement.
2. **Send the variant image** in each cart item, for example `variant.image`. Today the preview shows `product.image`, so a colour variant may show the default photo.
3. **Return the updated cart from the add-to-cart endpoint.** The frontend makes one extra `GET /customer/carts` after each add. If the add response contained the cart, that request could be dropped.

None of these change the existing response shape. Each one adds a field.
