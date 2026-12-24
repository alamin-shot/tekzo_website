import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

/**
 * The address next/image writes into pages (`images.path` in next.config.mjs;
 * keep the two, and the matcher in proxy.ts, the same). Cloudflare stores files
 * by their ending and "/_next/image" has none, so every picture used to come
 * from our own server.
 */
export const OPTIMIZED_IMAGE_PATH = "/images/optimized.webp";

/** Hands the request to Next's own image optimizer. */
export function serveOptimizedImage(request: NextRequest): NextResponse {
    const url = request.nextUrl.clone();
    url.pathname = "/_next/image";
    // Always WebP: Cloudflare keeps one copy per address for every visitor, so
    // it must not depend on what the first one's browser asked for.
    const headers = new Headers(request.headers);
    headers.set("accept", "image/webp");
    return NextResponse.rewrite(url, { request: { headers } });
}
