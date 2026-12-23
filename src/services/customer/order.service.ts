import clientFetchAPI from "@/services/http/clientFetchAPI";

// Orders of the signed-in customer, and public order tracking.
// Browser → /api/client-fetch → backend; errors carry { status, errors }.

export const getOrders = (page: string | number): Promise<unknown> => clientFetchAPI(`/customer/orders?page=${page}`, "GET");
export const getOrdersByStatus = (status: string | number): Promise<unknown> => clientFetchAPI(`/customer/orders?status=${status}`, "GET");
export const getOrderDetail = (id: string | number): Promise<unknown> => clientFetchAPI(`/customer/orders/${id}/detail`, "GET");
export const getOrderTracking = (id: string | number): Promise<unknown> => clientFetchAPI(`/customer/orders/${id}/tracking`, "GET");
export const repayOrder = (id: string | number, body: unknown): Promise<unknown> => clientFetchAPI(`/customer/orders/${id}/repay`, "POST", body);
export const trackGuestOrder = (body: unknown): Promise<unknown> => clientFetchAPI("/order-tracking", "POST", body);
