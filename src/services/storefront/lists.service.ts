import fetchPublicAPI from "@/services/http/fetchPublicAPI";

// Shared lists a client component loads itself when the server did not pass them.
export const loadCategories = (): Promise<unknown> => fetchPublicAPI("/categories");
export const loadBrands = (): Promise<unknown> => fetchPublicAPI("/brands");
export const loadSettings = (): Promise<unknown> => fetchPublicAPI("/settings");
export const loadPolicies = (): Promise<unknown> => fetchPublicAPI("/policies");
