import type { Metadata } from "next";
import { rec } from "@/lib/json";
import { getSeoPage } from "@/services/api";
import { str } from "@/lib/render";
import { pageCanonical } from "@/lib/seo/jsonLd";

export async function generateMetadata(): Promise<Metadata> {
  try {
    const seoData = rec(await getSeoPage("discovery"));

    return {
      title:
        str(seoData?.title) ||
        "TEKZO Discovery | Discover the Latest Smartphones, Gadgets & Tech Trends",
      description:
        str(seoData?.description) ||
        "Explore the latest smartphones, laptops, tablets, audio devices, and accessories at TEKZO. Discover premium tech products, expert reviews, and exclusive deals.",
      keywords:
        str(seoData?.tags) ||
        "TEKZO Discovery, Latest Gadgets Bangladesh, Trending Smartphones BD",

      // Open Graph
      openGraph: {
        title:
          str(seoData?.title) ||
          "TEKZO Discovery | Discover the Latest Smartphones, Gadgets & Tech Trends",
        description:
          str(seoData?.description) ||
          "Explore the latest smartphones, laptops, tablets, audio devices, and accessories at TEKZO.",
        url: pageCanonical(seoData?.canonicalUrl, "/discovery"),
        siteName: str(seoData?.siteName) || "TEKZO",
        images: seoData?.ogImage
          ? [
              {
                url: str(seoData.ogImage) ?? "",
                width: 1200,
                height: 630,
                alt: str(seoData?.title) || "TEKZO Discovery",
              },
            ]
          : [
              {
                url: "https://www.tekzo.com.bd/all-product-banner.webp",
                width: 1200,
                height: 630,
                alt: "TEKZO Discovery",
              },
            ],
        locale: "en_US",
        type: "website",
      },

      // Twitter Card
      twitter: {
        card: "summary_large_image",
        title:
          str(seoData?.title) ||
          "TEKZO Discovery | Discover the Latest Smartphones, Gadgets & Tech Trends",
        description:
          str(seoData?.description) ||
          "Explore the latest smartphones, laptops, tablets, audio devices, and accessories at TEKZO.",
        images: seoData?.ogImage
          ? [str(seoData.ogImage) ?? ""]
          : ["https://www.tekzo.com.bd/all-product-banner.webp"],
        site: "@TEKZO",
        creator: "@TEKZO",
      },

      // Canonical URL
      alternates: {
        canonical: pageCanonical(seoData?.canonicalUrl, "/discovery"),
      },

      // Robots
      robots: {
        index: true,
        follow: true,
        googleBot: {
          index: true,
          follow: true,
          "max-video-preview": -1,
          "max-image-preview": "large",
          "max-snippet": -1,
        },
      },

      // Additional Meta Tags
      category: "Technology",
      classification: "E-commerce",
    };
  } catch (error) {
    console.error("Error generating metadata:", error);
    return {
      title:
        "TEKZO Discovery | Discover the Latest Smartphones, Gadgets & Tech Trends",
      description:
        "Explore the latest smartphones, laptops, tablets, audio devices, and accessories at TEKZO. Discover premium tech products, expert reviews, and exclusive deals.",
    };
  }
}
