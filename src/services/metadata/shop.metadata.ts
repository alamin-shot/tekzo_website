import type { Metadata } from "next";
import type { SearchPageProps } from "@/types/route";
import { getShopProducts } from "@/services/api";
import { buildShopQuery } from "@/services/api/queries/shopQuery";
import { rec } from "@/lib/json";
import { str } from "@/lib/render";
import { tagsOr } from "@/lib/seo/metadata";
import { pagedCanonical, pagedTitle } from "@/lib/seo/pagination";

export async function generateMetadata({ searchParams }: SearchPageProps): Promise<Metadata> {
  const query = await searchParams;
  const data = rec(await getShopProducts(buildShopQuery({ page: 1 })));
  const seo = rec(data?.seoData);
  const lastPage = rec(rec(data?.products)?.pagination)?.last_page;

  const title = pagedTitle(str(seo?.title), query, lastPage);
  const description = str(seo?.description) ?? "";
  const keywords = tagsOr(seo?.tags, []);
  const baseUrl = (process.env.NEXT_PUBLIC_URL || "https://www.tekzo.com.bd").replace(/\/$/, "");
  const canonical = pagedCanonical(str(seo?.canonical) || `${baseUrl}/shop`, query, lastPage);
  const ogImage = str(seo?.ogImage) || "/all-product-banner.webp";
  const siteName = str(seo?.siteName);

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
      images: [{ url: ogImage, width: 1200, height: 630, alt: title }],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [ogImage],
    },
    // Other ai train and search stop
    other: {
      "content-signal": "search=yes,ai-train=no",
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
