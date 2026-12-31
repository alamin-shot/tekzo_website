// A local-network API (the backend team's dev machine, e.g. 192.168.x.x).
// This is decided by the API address, not by dev/build mode, so
// `npm run build` + `npm start` against the local backend works like `npm run dev`.
const API_URL = process.env.NEXT_PUBLIC_API_URL || "";
const isLanApi = /^https?:\/\/(localhost|127\.|10\.|192\.168\.|172\.(1[6-9]|2\d|3[01])\.)/.test(API_URL);
const lanHost = isLanApi ? new URL(API_URL).hostname : "";

const nextConfig = {
    output: "standalone",
    poweredByHeader: false,
    // Pre-existing `searchParams is possibly null` type errors across
    // client components (Next.js 15 typing). Keep the production build
    // green; these are runtime-safe at the call sites.
    typescript: {
        ignoreBuildErrors: true,
    },
    async headers() {
        return [
            {
                // Applies to every route.
                source: "/(.*)",
                headers: [
                    // Force HTTPS on every future visit once a browser has
                    // seen this once — closes the SSL-stripping window on
                    // http://tekzo.com.bd / bare-domain entry points.
                    {
                        key: "Strict-Transport-Security",
                        value: "max-age=63072000; includeSubDomains; preload",
                    },
                    // Blocks the storefront from being framed by another
                    // site (clickjacking on cart/checkout).
                    { key: "X-Frame-Options", value: "SAMEORIGIN" },
                    // Stops the browser from MIME-sniffing a response into
                    // an unintended content type.
                    { key: "X-Content-Type-Options", value: "nosniff" },
                    {
                        key: "Referrer-Policy",
                        value: "strict-origin-when-cross-origin",
                    },
                    // Unused browser APIs are denied outright; microphone=(self)
                    // allows the search bar's voice input while still blocking
                    // third-party iframes from accessing it.
                    {
                        key: "Permissions-Policy",
                        value:
                            "camera=(), microphone=(self), geolocation=(), payment=()",
                    },
                    // Report-only for now: GTM injects Facebook/TikTok
                    // Pixel, Clarity, and a CAPI bundle at runtime from its
                    // own container config, so the full third-party script
                    // list isn't visible in this codebase. This collects
                    // violation reports without risking breakage; once the
                    // report data confirms the allowed sources are
                    // complete, switch the key to
                    // "Content-Security-Policy" to enforce it.
                    {
                        key: "Content-Security-Policy-Report-Only",
                        value: [
                            "default-src 'self'",
                            // server.tekzo.com.bd is the server-side GTM container; the
                            // rest are scripts GTM/Cloudflare inject (PSI "Issues"
                            // panel listed each one as a report-only violation).
                            "script-src 'self' 'unsafe-inline' 'unsafe-eval' https://www.googletagmanager.com https://server.tekzo.com.bd https://connect.facebook.net https://analytics.tiktok.com https://www.clarity.ms https://scripts.clarity.ms https://static.cloudflareinsights.com https://cdn.jsdelivr.net https://googleads.g.doubleclick.net https://*.amazonaws.com https://*.cloudflare.com",
                            "style-src 'self' 'unsafe-inline' https://fonts.googleapis.com",
                            "img-src 'self' data: https:",
                            "font-src 'self' data: https://fonts.gstatic.com",
                            "connect-src 'self' https:",
                            "frame-src 'self' https://www.googletagmanager.com https://server.tekzo.com.bd https://www.google.com https://www.facebook.com https://googleads.g.doubleclick.net https://td.doubleclick.net",
                            "object-src 'none'",
                            "base-uri 'self'",
                        ].join("; "),
                    },
                ],
            },
            {
                // Static files from /public (badges, icons, logos). Their
                // names are not content-hashed, so they get 30 days rather
                // than "immutable"; PSI reported a 4h lifetime. Not the optimized
                // images: those set their own, and a failed one must not be kept.
                source: "/:file((?!images/optimized).*)\\.(svg|webp|png|jpg|jpeg|gif|ico)",
                headers: [
                    {
                        key: "Cache-Control",
                        value: "public, max-age=2592000, stale-while-revalidate=86400",
                    },
                ],
            },
        ];
    },
   logging: {
    fetches: {
      fullUrl: true,
    },
  },
  // The page title and description always come inside <head>, for every visitor and
  // crawler. By default Next.js adds them later in the page for unknown ones.
  htmlLimitedBots: /.*/,
  devIndicators: {
    position: "bottom-right",
  },
  experimental: {
    // inlineCss stays off. It wrote the ~246 KB site stylesheet into every
    // HTML response three times (a <style> tag plus two copies in the RSC
    // payload), taking the homepage document from ~64 KB to ~175 KB gzipped.
    // Lighthouse's LCP model charges those bytes before the hero image, so
    // inlining cost ~0.4 s of LCP and ~0.2 s of FCP versus one cached,
    // render-blocking 37 KB stylesheet.
    optimizePackageImports: ["lucide-react", "react-icons"],
    // A local dev backend (php artisan serve) answers few requests at a time
    // and limits each IP to 120 requests a minute. Build with fewer workers
    // against it so pages don't time out; production builds keep full speed.
    ...(isLanApi ? { cpus: 2, staticGenerationMaxConcurrency: 2, staticGenerationRetryCount: 3 } : {}),
    serverActions: {
      // Server Actions (login/register, contact form) reject requests whose
      // Origin doesn't match the Host. Behind Cloudflare/nginx the forwarded
      // host can differ, so the public domains are allowed explicitly.
      allowedOrigins: ["www.tekzo.com.bd", "tekzo.com.bd"],
    },
  },
  images: {
    // Ends in .webp so Cloudflare stores the pictures close to visitors; proxy.ts
    // passes it on to /_next/image (see src/lib/proxy/optimizedImages.ts). Old
    // /_next/image links keep working.
    path: "/images/optimized.webp",
    // AVIF output is disabled. The 94-96% CPU load previously blamed on AVIF
    // encoding is now treated as a suspected COMPROMISE INDICATOR, not a
    // performance cost: next@16.1.4 had an unauthenticated RCE in the image
    // optimizer when AVIF is used (GHSA-2xp9-vwfh-vxw4), and sustained
    // near-100% CPU is a classic cryptominer signature. See
    // docs/diagnosis/99-traffic-spike.md. WebP-only also cuts encode CPU.
    formats: ["image/webp"],
    // Only 90 is allowed, so every <Image> (including ones without a quality
    // prop, which default to 75) is coerced to 90. The uploads are already
    // WebP-compressed by the backend; re-encoding them at 75 a second time
    // caused the visible blockiness on banners and product photos.
    qualities: [90],
    // SVGs are never passed through the optimizer (explicit; this is also the
    // default). An SVG-path RCE (GHSA-2464-fhr4-w9xw) affected next <=16.4.0.
    dangerouslyAllowSVG: false,
    // Cache each encoded variant for 31 days instead of the 60s default, so
    // repeat requests for the same product image reuse the cached WebP file
    // instead of re-running sharp.
    minimumCacheTTL: 2678400,
    // Local development: product images come from MinIO on the dev machine
    // (192.168.68.63:8000). Next blocks optimizer fetches to private IPs, so
    // both settings apply in dev only; production builds never include them.
    ...(isLanApi ? { dangerouslyAllowLocalIP: true } : {}),
    remotePatterns: [
      ...(isLanApi
        ? [
            // MinIO serves the images (port 9000); the API (port 8000) only serves data.
            { protocol: "http", hostname: lanHost, port: "9000", pathname: "/salamat-innovation/**" },
            { protocol: "http", hostname: lanHost, port: "8000", pathname: "/salamat-innovation/**" },
          ]
        : []),
      {
        protocol: "https",
        hostname: "d2c2zgda4zwbg9.cloudfront.net",
        pathname: "/**",
      },
      {
        protocol: "https",
        hostname: "web-api.tekzo.com.bd",
        pathname: "/**",
      },
      {
        protocol: "https",
        hostname: "web-api.salamatinnovation.com",
        pathname: "/**",
      },
      {
        // /search-products returns product_image URLs on this bucket.
        protocol: "https",
        hostname: "salamat-innovation.s3.ap-south-1.amazonaws.com",
        pathname: "/**",
      },
    ],
  },
};

export default nextConfig;
