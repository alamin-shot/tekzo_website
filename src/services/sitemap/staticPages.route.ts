import { urlsetResponse } from "@/lib/seo/sitemap";
import { STATIC_PATHS } from "@/data/sitemap/staticPaths.data";

export function GET(): Response {
  return urlsetResponse(STATIC_PATHS.map((path) => ({ path })));
}
