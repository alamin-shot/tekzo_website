import clientFetchAPI from "@/services/http/clientFetchAPI";

// Wishlist.
// Browser → /api/client-fetch → backend; errors carry { status, errors }.

export const getWishlist = (): Promise<unknown> => clientFetchAPI("/customer/wishlists", "GET");
export const addWishlistItem = (body: unknown): Promise<unknown> => clientFetchAPI("/customer/wishlists", "POST", body);
export const removeWishlistItem = (id: string | number): Promise<unknown> => clientFetchAPI(`/customer/wishlists/${id}`, "DELETE");
