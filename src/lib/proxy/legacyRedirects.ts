import { STATIC_REDIRECTS } from "@/data/proxy/legacyRedirects.data";

export function resolveLegacyRedirect(pathname: string, search: string): string | null {
    // /brand/details/:slug and /brand/:slug -> /brands/:slug (lowercase-only slugs)
    let match = pathname.match(/^\/brand\/details\/([^/]+)\/?$/i);
    if (match) return `/brands/${match[1].toLowerCase()}${search}`;

    match = pathname.match(/^\/brand\/([^/]+)\/?$/i);
    if (match) return `/brands/${match[1].toLowerCase()}${search}`;

    // /categories/details/:slug and /category/:slug -> /categories/:slug
    match = pathname.match(/^\/categories\/details\/([^/]+)\/?$/i);
    if (match) return `/categories/${match[1]}${search}`;

    match = pathname.match(/^\/category\/([^/]+)\/?$/i);
    if (match) return `/categories/${match[1]}${search}`;

    // /career/apply/:slug and /career/:slug -> /careers/apply/:slug
    match = pathname.match(/^\/career\/apply\/([^/]+)\/?$/i);
    if (match) return `/careers/apply/${match[1]}${search}`;

    match = pathname.match(/^\/career\/([^/]+)\/?$/i);
    if (match) return `/careers/apply/${match[1]}${search}`;

    if (STATIC_REDIRECTS[pathname]) return `${STATIC_REDIRECTS[pathname]}${search}`;

    return null;
}
