import clientFetchAPI from "@/services/http/clientFetchAPI";

// Address book, plus the district and area lists its form needs.
// Browser → /api/client-fetch → backend; errors carry { status, errors }.

export const getAddresses = (): Promise<unknown> => clientFetchAPI("/customer/addresses", "GET");
export const createAddress = (body: unknown): Promise<unknown> => clientFetchAPI("/customer/addresses", "POST", body);
export const updateAddress = (id: string | number, body: unknown): Promise<unknown> => clientFetchAPI(`/customer/addresses/${id}`, "PUT", body);
export const setDefaultAddress = (id: string | number, body: unknown): Promise<unknown> => clientFetchAPI(`/customer/default-address/${id}`, "PATCH", body);
export const getDistrictList = (): Promise<unknown> => clientFetchAPI("/districts", "GET");
export const getAreaList = (districtId: string | number): Promise<unknown> => clientFetchAPI(`/areas/${districtId}`, "GET");
