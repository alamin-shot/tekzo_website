import { ALLOWED_IMAGE_HOSTS } from "@/data/imageHosts.data";

// One place that turns an API image value into a `src` that next/image can
// always render.
//
// Why: the API returns `null` for media it can't resolve (e.g. after the
// AWS → DigitalOcean move), and next/image breaks on two inputs:
// - an empty string: a broken-image icon (plus a full page re-request in some browsers);
// - a host missing from `images.remotePatterns`: it throws, and the error
//   boundary replaces the whole page.
// Both become the placeholder here, so missing media degrades to a neutral
// image instead of a broken icon or a crashed page.

export const IMAGE_PLACEHOLDER = "/placeholder.jpg";

/** A loadable image URL, or null when the value can't be shown. */
export function mediaUrl(value: unknown): string | null {
  if (typeof value !== "string") return null;
  const raw = value.trim();
  if (!raw) return null;
  // site-local files under /public
  if (raw.startsWith("/") && !raw.startsWith("//")) return raw;
  try {
    const url = new URL(raw.startsWith("//") ? `https:${raw}` : raw);
    return ALLOWED_IMAGE_HOSTS.includes(url.hostname) ? url.href : null;
  } catch {
    return null;
  }
}

/** `mediaUrl`, falling back to the placeholder (or the given fallback). */
export function mediaSrc(value: unknown, fallback: string = IMAGE_PLACEHOLDER): string {
  return mediaUrl(value) ?? fallback;
}

/**
 * Props for an <Image> whose picture may be on any host (a customer's upload, a
 * Google profile photo). A host next/image doesn't know is loaded directly
 * instead of crashing the page; no picture at all gives the placeholder.
 */
export function anyHostImage(value: unknown): { src: string; unoptimized: boolean } {
  const raw = typeof value === "string" ? value.trim() : "";
  if (!raw) return { src: IMAGE_PLACEHOLDER, unoptimized: false };
  const known = mediaUrl(raw);
  return { src: known ?? raw, unoptimized: !known };
}
