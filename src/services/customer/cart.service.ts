import clientFetchAPI from "@/services/http/clientFetchAPI";

// Signed-in cart. Guests use lib/guestCart (localStorage).
// Browser → /api/client-fetch → backend; errors carry { status, errors }.

export const getCart = (): Promise<unknown> => clientFetchAPI("/customer/carts", "GET");
export const addCartItem = (body: unknown): Promise<unknown> => clientFetchAPI("/customer/carts", "POST", body);
export const updateCartItem = (id: string | number, body: unknown): Promise<unknown> => clientFetchAPI(`/customer/carts/${id}`, "PATCH", body);
export const removeCartItem = (id: string | number): Promise<unknown> => clientFetchAPI(`/customer/carts/${id}`, "DELETE");
export const toggleCartItemSelection = (body: unknown): Promise<unknown> => clientFetchAPI("/customer/carts/item/select-toggle", "PATCH", body);
