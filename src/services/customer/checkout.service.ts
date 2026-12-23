import clientFetchAPI from "@/services/http/clientFetchAPI";

// Guest checkout: settings, phone OTP, placing and re-paying an order.
// Browser → /api/client-fetch → backend; errors carry { status, errors }.

export const getGuestCheckoutConfig = (): Promise<unknown> => clientFetchAPI("/customer/guest-checkout-config", "GET");
export const requestGuestOtp = (body: unknown): Promise<unknown> => clientFetchAPI("/customer/gust-phone-verify-request", "POST", body);
export const verifyGuestOtp = (body: unknown): Promise<unknown> => clientFetchAPI("/customer/gust-phone-verify", "POST", body);
export const repayGuestOrder = (body: unknown): Promise<unknown> => clientFetchAPI("/customer/gust-repay", "POST", body);

/** Signed-in customers and guests order through different endpoints. */
export const placeOrder = (isSignedIn: boolean, body: unknown): Promise<unknown> =>
  clientFetchAPI(isSignedIn ? "/customer/checkouts" : "/customer/gust-buy-now", "POST", body);
