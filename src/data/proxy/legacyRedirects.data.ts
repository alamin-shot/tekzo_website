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
