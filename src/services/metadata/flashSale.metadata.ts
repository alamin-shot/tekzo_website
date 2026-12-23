import type { Metadata } from "next";
import { getFlashSaleData } from "@/services/api";
import { DEFAULT_FLASH_SALE_SEO } from "@/data/FlashSale/flashSaleSeo.data";
import { str } from "@/lib/render";
import { tagsOr } from "@/lib/seo/metadata";
import { requireString } from "@/lib/json";

export async function generateMetadata(): Promise<Metadata> {
  const data = await getFlashSaleData();
  const seo = data?.seoData || DEFAULT_FLASH_SALE_SEO;

  const baseUrl = (process.env.NEXT_PUBLIC_URL || "https://www.tekzo.com.bd").replace(/\/$/, "");
  const title = str(seo?.title) || "Flash Sale Gadgets in Bangladesh";
  const description =
    str(seo?.description) ||
    "Shop the latest Flash Sale deals at TEKZO Bangladesh. Save big on smartphones, chargers, power banks, cables, and audio devices. Limited-time offers available online.";
  const canonical = str(seo?.canonical) || `${baseUrl}/flash-sale`;
  const siteName = str(seo?.siteName) || "TEKZO";
  const keywords = tagsOr(seo?.tags, [
        "Flash Sale Bangladesh",
        "Gadget Flash Sale",
        "Smartphone Deals Bangladesh",
        "Tech Accessories Sale",
        "Power Bank Sale",
        "USB Cable Offer",
        "Fast Charger Sale",
        "Mobile Accessories Discount",
        "TEKZO Flash Sale",
        "Electronics Offer Bangladesh",
        "Online Gadget Store Bangladesh",
      ]);

  // Always truthy (string fallback); `.startsWith` on a truthy non-string threw; kept.
  let ogImage = requireString(seo?.banner || seo?.info_banner || seo?.logo || "/sidebar-icons/offers.png");
  if (ogImage && ogImage.startsWith("/")) {
    ogImage = `${baseUrl}${ogImage}`;
  }

  return {
    title,
    description,
    keywords,
    metadataBase: new URL(baseUrl),
    alternates: {
      canonical,
    },
    openGraph: {
      title,
      description,
      url: canonical,
      siteName,
      type: "website",
      locale: "en_US",
      images: [
        {
          url: ogImage,
          width: 1200,
          height: 630,
          alt: title,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [ogImage],
    },
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        "max-image-preview": "large",
        "max-snippet": -1,
      },
    },
    other: {
      "content-signal": "search=yes,ai-train=no",
    },
  };
}
