import { notFound } from "next/navigation";
import { apiStatus } from "@/lib/http/apiErrorMessage";

/**
 * For getters whose result IS the page (a product, brand, category, policy).
 * - 404 from the API: a real 404 page. These used to answer 200 with an empty
 *   page, which Search Console reports as "Soft 404".
 * - Any other failure (timeout, 429, 5xx): throw. A cached page keeps its last
 *   good version; it used to be replaced by "No Products Found" for an hour.
 * `next build` still falls back to the empty page, so an API hiccup can't fail a deploy.
 */
export function failPage(err: unknown): void {
  if (apiStatus(err) === 404) notFound();
  if (process.env.NEXT_PHASE !== "phase-production-build") throw err;
}
