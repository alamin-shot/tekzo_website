import { siteIcons } from "@/app/(main)/_components/layout.icons";
import type { Metadata } from "next";
import { getSettings } from "@/lib/api";
import { rec, requireString } from "@/lib/json";
import { str } from "@/lib/render";

// app/page.js (home)
export async function generateMetadata(): Promise<Metadata> {
  const setting = await getSettings();
  const seo = rec(rec(setting)?.seoData || {});

  // (String() is the conversion `new URL(base)` and the template strings
  // below already applied.)
  const base = String(seo?.canonical || (process.env.NEXT_PUBLIC_URL || "https://www.tekzo.com.bd").replace(/\/$/, ""));

  const title = str(seo?.title) || "TEKZO - Authorised & Multi-Brand Tech Store";
  const siteName = str(seo?.siteName) || "Tekzo";
  const description = str(seo?.description) || "Gadgets and Tech Distributor in Bangladesh";

  // seoData.ogImage is the 640x147 logo; Meta needs at least 200x200 and shows 1200x630 best.
  const ogImage = str(seo?.shareImage) || `${base}/og/tekzo-share.jpg`;

  // Keywords (optional)
  const keywords = seo?.tags
    ? requireString(seo.tags)
        .split(",")
        .map((t) => t.trim())
    : [];

  const companyIcon = str(rec(setting)?.company_icon);

  return {
    // Title system (global template)
    title: {
      default: title,
      template: `%s | ${siteName}`,
    },

    description,
    keywords,

    // Author signals: <meta name="author">, <link rel="author">, creator/publisher.
    // The store itself is the author of its pages; /about-us says who that is.
    authors: [{ name: siteName, url: `${base}/about-us` }],
    creator: siteName,
    publisher: siteName,

    //  Prevent crash
    metadataBase: new URL(base),

    // Other ai train and search stop
    other: {
      "content-signal": "search=yes,ai-train=no",
    },

    //  Canonical
    alternates: {
      // "./" resolves to each page's own path (against metadataBase), so pages
      // without their own canonical point to themselves instead of the homepage.
      canonical: "./",
    },

    // OpenGraph (Facebook, LinkedIn)
    openGraph: {
      type: "website",
      locale: "en_US",
      url: base,
      siteName,
      title,
      description,
      images: [{ url: ogImage, width: 1200, height: 630, alt: title }],
    },

    // Twitter
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [ogImage],
    },

    //  Robots
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        "max-image-preview": "large",
      },
    },

    // Icons
    icons: siteIcons(companyIcon),

  };
}
