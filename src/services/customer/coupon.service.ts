import clientFetchAPI from "@/services/http/clientFetchAPI";

// Coupons, for guests and signed-in customers.
// Browser → /api/client-fetch → backend; errors carry { status, errors }.

export const checkGuestCoupon = (body: unknown): Promise<unknown> => clientFetchAPI("/customer/gust-check-coupon", "POST", body);
export const applyCartCoupon = (body: unknown): Promise<unknown> => clientFetchAPI("/customer/apply-coupon", "POST", body);
export const removeCartCoupon = (): Promise<unknown> => clientFetchAPI("/customer/remove-coupon", "DELETE", {});
