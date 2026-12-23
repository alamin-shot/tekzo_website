import clientFetchAPI from "@/services/http/clientFetchAPI";

// "Sell your device" requests.
// Browser → /api/client-fetch → backend; errors carry { status, errors }.

export const getSellRequests = (page: string | number): Promise<unknown> => clientFetchAPI(`/customer/sell-device-requests?page=${page}`, "GET");
export const getSellRequest = (id: string | number): Promise<unknown> => clientFetchAPI(`/customer/sell-device-requests/${id}`, "GET");
export const createSellRequest = (body: unknown): Promise<unknown> => clientFetchAPI("/customer/sell-device-requests", "POST", body);
export const updateSellRequest = (id: string | number, body: unknown): Promise<unknown> => clientFetchAPI(`/customer/sell-device-requests/${id}`, "PATCH", body);
export const deleteSellRequest = (id: string | number): Promise<unknown> => clientFetchAPI(`/customer/sell-device-requests/${id}`, "DELETE");
export const uploadSellRequestImage = (body: unknown): Promise<unknown> => clientFetchAPI("/customer/sell-device-requests/upload-image", "POST", body);
