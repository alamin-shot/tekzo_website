import type { Metadata } from "next";
import type { SlugPageProps } from "@/types/route";
import { rec } from "@/lib/json";
import { str } from "@/lib/render";
import { withoutSiteName } from "@/lib/seo/metadata";
import { pagedCanonical, pagedTitle } from "@/lib/seo/pagination";
import { getPreOwnedProducts } from "@/services/api";

/** /used-device/{model}. The API writes the title and description from live prices: show them unchanged. */
export async function generateMetadata({ params, searchParams }: SlugPageProps): Promise<Metadata> {
  const { slug } = await params;
  const res = await getPreOwnedProducts(slug);
  const data = rec(rec(res)?.data);
  const seo = rec(data?.seoData);
  if (!seo) return {};
  const query = await searchParams;
  const lastPage = rec(data?.pagination)?.last_page;
  const canonical = str(seo.canonical);
  const title = withoutSiteName(str(seo.title));
  return {
    title: pagedTitle(title, query, lastPage),
    description: str(seo.description),
    keywords: str(seo.tags),
    alternates: { canonical: canonical && pagedCanonical(canonical, query, lastPage) },
    openGraph: {
      title,
      description: str(seo.description),
      siteName: str(seo.siteName),
      images: seo.ogImage ? [{ url: str(seo.ogImage) ?? "" }] : [],
    },
  };
}
