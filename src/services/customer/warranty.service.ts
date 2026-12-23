import clientFetchAPI from "@/services/http/clientFetchAPI";

// Warranty claims.
// Browser → /api/client-fetch → backend; errors carry { status, errors }.

export const submitWarrantyClaim = (body: unknown): Promise<unknown> => clientFetchAPI("/customer/warranty-claims", "POST", body);
