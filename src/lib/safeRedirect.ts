// Any address works here: only used to see whether a path stays on its own site.
const PROBE_ORIGIN = "http://same-site.invalid";

/**
 * A "go back to" address taken from the URL or a form, or `fallback` when it
 * would leave the site. Browsers read `//evil.com`, `/\evil.com` and a slash
 * followed by a tab or newline as another website, so a leading "/" is not
 * enough; the URL parser applies the same rules as the browser.
 */
export function safeRedirectPath(value: unknown, fallback = "/"): string {
  if (typeof value !== "string" || !value.startsWith("/")) return fallback;
  try {
    const url = new URL(value, PROBE_ORIGIN);
    const staysHere = url.origin === PROBE_ORIGIN && !url.pathname.startsWith("//");
    return staysHere ? value : fallback;
  } catch {
    return fallback;
  }
}
