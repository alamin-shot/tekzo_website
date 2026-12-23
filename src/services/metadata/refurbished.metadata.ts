import type { SearchPageProps } from "@/types/route";
import type { Metadata } from "next";
import { getRefurbishedProducts, getSeoPage } from "@/services/api";
import { rec } from "@/lib/json";
import { str } from "@/lib/render";
import { pageCanonical } from "@/lib/seo/jsonLd";
import { tagsOr, withoutSiteName } from "@/lib/seo/metadata";
import { pagedCanonical, pagedTitle } from "@/lib/seo/pagination";

// ─── Metadata Generation ───────────────────────────────────────
export async function generateMetadata({ searchParams }: SearchPageProps): Promise<Metadata> {
  const params = await searchParams;
  const [seoRaw, result] = await Promise.all([getSeoPage("refurbished"), getRefurbishedProducts({ per_page: 48 })]);
  const seoData = rec(seoRaw);
  const lastPage = rec(result?.pagination)?.last_page;

  const title = pagedTitle(withoutSiteName(str(seoData?.title)) || "Certified Refurbished Smartphones | Best Prices & Warranty", params, lastPage);
  const description = str(seoData?.description) || "Browse top certified refurbished smartphones at Tekzo. Best prices, authentic quality, and official warranty in Bangladesh.";
  const canonical = pagedCanonical(pageCanonical(seoData?.canonicalUrl, "/refurbished"), params, lastPage);
  const ogImage = str(seoData?.ogImage) || "/sidebar-icons/used-device.png";

  return {
    title,
    description,
    keywords: tagsOr(seoData?.tags, ["refurbished smartphones", "used iphones", "galaxy refurbished", "pixel phones", "tekzo", "bangladesh"]),
    alternates: { canonical },
    openGraph: {
      title,
      description,
      url: canonical,
      siteName: str(seoData?.siteName) || "Tekzo",
      type: "website",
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
      images: ogImage,
    },
  };
}
