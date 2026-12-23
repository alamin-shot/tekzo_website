// The only quality the image optimizer accepts (`images.qualities` in next.config.mjs).
const IMAGE_QUALITY = "90";

// Closed storage hosts. Their files moved to the API's media folder under the same path.
const CLOSED_MEDIA_HOSTS = [
    "https://d2c2zgda4zwbg9.cloudfront.net/",
    "https://salamat-innovation.s3.ap-south-1.amazonaws.com/",
];
const MEDIA_ORIGIN = "https://web-api.tekzo.com.bd/media/salamat-innovation/v2/";

/**
 * Image links made before 14 Dec 2026 ask for quality 75, which the optimizer
 * now refuses with a 400. Google and other sites still hold them, so they are
 * sent to the same picture at today's quality.
 */
export function resolveLegacyImage(pathname: string, searchParams: URLSearchParams): string | null {
    if (pathname !== "/_next/image" || searchParams.get("q") !== "75") return null;

    const image = searchParams.get("url");
    const width = searchParams.get("w");
    if (!image || !width) return null;

    const closedHost = CLOSED_MEDIA_HOSTS.find((host) => image.startsWith(host));
    const url = closedHost ? MEDIA_ORIGIN + image.slice(closedHost.length) : image;

    // Same encoding as next/image, so the optimizer's and Cloudflare's cached copies are reused.
    return `/_next/image?url=${encodeURIComponent(url)}&w=${encodeURIComponent(width)}&q=${IMAGE_QUALITY}`;
}
