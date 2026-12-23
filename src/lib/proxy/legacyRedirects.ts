import type { StaticRedirectMap } from "@/types/proxy";

// Old (pre-redesign) URL structure that Google still has indexed but no
// longer resolves to anything — these 301s recover that SEO equity instead
// of leaving them as dead 404s. See GSC "Not found (404)" report.
export const STATIC_REDIRECTS: StaticRedirectMap = {
    '/home': '/',
    '/all-brands': '/brands',
    '/all-categories': '/categories',
    '/all-products': '/shop',
    '/offers': '/shop/offer',
    '/faqs': '/faq',
    '/preowned-device': '/marketplace',
    // Listed in our own sitemap until Dec 2026, but the policy's slug is terms-condition.
    '/policy/terms-conditions': '/policy/terms-condition',
    '/policy/terms-and-conditions': '/policy/terms-condition',
    // Same page under two addresses; one keeps the ranking.
    '/new-arrival': '/new-arrival-products',
};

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
