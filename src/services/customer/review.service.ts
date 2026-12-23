import clientFetchAPI from "@/services/http/clientFetchAPI";

// Product reviews and the delivered products waiting for one.
// Browser → /api/client-fetch → backend; errors carry { status, errors }.

export const getReviews = (page: string | number): Promise<unknown> => clientFetchAPI(`/customer/reviews?page=${page}`, "GET");
export const submitReview = (body: unknown): Promise<unknown> => clientFetchAPI("/customer/reviews", "POST", body);
export const getDeliveredProducts = (): Promise<unknown> => clientFetchAPI("/customer/delivered-products", "GET");
export const getDeliveredProduct = (id: string | number): Promise<unknown> => clientFetchAPI(`/customer/delivered-products/${id}`, "GET");
