import type { SearchPageProps } from "@/types/route";
import type { Metadata } from "next";
import { requireString, fieldsOf, rec } from "@/lib/json";
import { getGroupedPreOwnedProducts } from "@/services/api";
import { str } from "@/lib/render";
import { tagsOr } from "@/lib/seo/metadata";
import { pageCanonical } from "@/lib/seo/jsonLd";
import { pagedCanonical, pagedTitle } from "@/lib/seo/pagination";

// ─── Dynamic Metadata ─────────────────────────────────────
export async function generateMetadata({ searchParams }: SearchPageProps): Promise<Metadata> {
  const query = await searchParams;
  const { page, brand } = query;
  const currentPage = Number(page) || 1;
  const selectedBrandSlugs = brand
    ? requireString(brand).split(",").filter(Boolean)
    : undefined;

  // Same args as the page body's call below so React's cache() dedupes this
  // into a single request instead of firing two origin API calls.
  const { seoData: seoRaw, pagination } = fieldsOf(await getGroupedPreOwnedProducts(
    currentPage,
    undefined,
    undefined,
    selectedBrandSlugs,
  ));
  const seoData = rec(seoRaw);
  const lastPage = rec(pagination)?.last_page;
  const title = pagedTitle(str(seoData?.title), query, lastPage);
  const description = str(seoData?.description) ?? "";
  const keywords = tagsOr(seoData?.tags, []);
  const canonical = pagedCanonical(pageCanonical(seoData?.canonicalUrl, "/marketplace"), query, lastPage);
  const ogImage = str(seoData?.ogImage) || "/all-product-banner.webp";
  const siteName = str(seoData?.siteName);

  return {
    title,
    description,
    keywords,
    alternates: { canonical },
    openGraph: {
      title,
      description,
      url: canonical,
      siteName,
      type: "website",
      locale: "en_US",
      images: [{ url: ogImage, width: 1200, height: 630, alt: title }],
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
  };
}
