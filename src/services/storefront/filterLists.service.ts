import fetchAPI from "@/services/http/fetchAPI";

// Filter options for the catalog pages. fetchAPI is a Server Action when a
// client component calls it, so these run on our server (known bug #4, kept).
export const loadFilterBrands = (): Promise<unknown> => fetchAPI("/brands");
export const loadFilterCategories = (): Promise<unknown> => fetchAPI("/categories");
