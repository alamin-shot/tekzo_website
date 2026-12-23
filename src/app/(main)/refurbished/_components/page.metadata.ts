import type { SearchPageProps } from "@/types/route";
import type { Metadata } from "next";
import { getRefurbishedProducts } from "@/lib/api";
import { rec } from "@/lib/json";
import { str } from "@/lib/render";

// ─── Metadata Generation ───────────────────────────────────────
export async function generateMetadata({ searchParams }: SearchPageProps): Promise<Metadata> {
  const params = await searchParams;
  const result = await getRefurbishedProducts();
  const seoData = rec(rec(result?.data)?.seoData);
  const baseUrl = (process.env.NEXT_PUBLIC_URL || "https://www.tekzo.com.bd").replace(/\/$/, "");

  const title = str(seoData?.title) || "Certified Refurbished Smartphones | Best Prices & Warranty | Tekzo";
  const description = str(seoData?.description) || "Browse top certified refurbished smartphones at Tekzo. Best prices, authentic quality, and official warranty in Bangladesh.";
  // Was /refurbished-smartphones, which 404s.
  const canonical = `${baseUrl}/refurbished`;
  const ogImage = str(seoData?.banner) || "/all-product-banner.webp";

  return {
    title,
    description,
    keywords: str(seoData?.meta_keywords) || "refurbished smartphones, used iphones, galaxy refurbished, pixel phones, tekzo, bangladesh",
    alternates: { canonical },
    openGraph: {
      title,
      description,
      url: canonical,
      siteName: str(seoData?.siteName) || "Tekzo",
      type: "website",
      images: [
        {
          url: "/sidebar-icons/used-device.png",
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
      images: "/sidebar-icons/used-device.png",
    },
  };
}
