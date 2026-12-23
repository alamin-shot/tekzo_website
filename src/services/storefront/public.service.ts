// Public data read straight from the backend by the browser (no login needed).
// These return the raw Response: each caller decides what a failure means.

export const API_URL = process.env.NEXT_PUBLIC_API_URL;

export const fetchProductResponse = (slug: string, init?: RequestInit): Promise<Response> => fetch(`${API_URL}/product/${slug}`, init);
export const fetchPreOwnedProductsResponse = (slug: string): Promise<Response> => fetch(`${API_URL}/pre-owneds/${slug}/products`);
export const fetchSearchProductsResponse = (query: string, init?: RequestInit): Promise<Response> =>
  fetch(`${API_URL}/search-products?query=${encodeURIComponent(query)}`, init);
export const fetchDistrictsResponse = (): Promise<Response> => fetch(`${API_URL}/districts`);
export const fetchAreasResponse = (districtId: string): Promise<Response> => fetch(`${API_URL}/areas/${districtId}`);
export const fetchRefurbishedsResponse = (): Promise<Response> => fetch(`${API_URL}/refurbisheds?per_page=48`);
export const fetchRefurbishedBrandsResponse = (): Promise<Response> => fetch(`${API_URL}/refurbished-brands`);
export const fetchEmiListResponse = (): Promise<Response> => fetch(`${API_URL}/emi-list?amount=1000`, { headers: { Accept: "application/json" } });

/** Static sample file in /public, not the backend. */
export const fetchSampleProductsResponse = (): Promise<Response> => fetch("/card/products.json");

/** Live search through our own /api/search route. */
export const fetchLiveSearchResponse = (query: string, signal: AbortSignal): Promise<Response> =>
  fetch(`/api/search?q=${encodeURIComponent(query)}`, { signal });
