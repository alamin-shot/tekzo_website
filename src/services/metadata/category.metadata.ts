import type { SlugPageProps } from "@/types/route";
import type { Metadata } from "next";
import { unstable_rethrow } from "next/navigation";
import { fieldsOf, rec } from "@/lib/json";
import { getCategoryInfo, getCategoryProductsBySlug } from "@/services/api";
import { str } from "@/lib/render";
import { hasPrice, priceTitle } from "@/lib/seo/priceTitle";
import { tagsOr, absoluteOgImage, withoutSiteName } from "@/lib/seo/metadata";
import { pagedCanonical, pagedTitle } from "@/lib/seo/pagination";

// ─── Dynamic Metadata ─────────────────────────────────────
export async function generateMetadata({ params, searchParams }: SlugPageProps): Promise<Metadata> {
  try {
    const { slug } = await params;
    // (destructuring threw for a null searchParams; fieldsOf keeps that)
    const query = fieldsOf(await searchParams);
    const { brand, page, sort_by, stock, min_price, max_price, search } = query;
    const currentPage = Number(page) || 1;

    // Fetch both category info and products for complete metadata
    const [categoryInfo, data] = await Promise.all([getCategoryInfo(slug), getCategoryProductsBySlug(slug, brand, currentPage, sort_by, stock, min_price, max_price, search)]);

    const seo = rec(rec(data)?.seoData);
    const lastPage = rec(rec(data)?.pagination)?.last_page;
    const baseUrl = (process.env.NEXT_PUBLIC_URL || "https://www.tekzo.com.bd").replace(/\/$/, "");

    // Build fallback title and description
    // (template strings and the keyword list stringify the name, as String() does)
    const categoryName = String(rec(categoryInfo)?.name || slug.replace(/-/g, " "));
    const ownTitle = withoutSiteName(str(seo?.title));
    const title = pagedTitle(hasPrice(rec(data)?.products) ? priceTitle(ownTitle, categoryName) : ownTitle || categoryName, query, lastPage);
    const description =
      str(seo?.description) || str(rec(data)?.description) || `Explore ${categoryName} products at TEKZO, with prices in taka and delivery across Bangladesh.`;

    const keywords = tagsOr(seo?.tags, [categoryName, "tekzo", "bangladesh"]);

    // Filters are variations of the same category, so they canonicalize to the
    // plain category URL; page 2 and up are pages of their own.
    const canonical = pagedCanonical(str(seo?.canonical) || `${baseUrl}/categories/${slug}`, query, lastPage);

    // Get image - ensure it's an absolute URL
    // Convert relative URLs to absolute URLs
    const ogImage = absoluteOgImage(seo?.ogImage, baseUrl);

    const siteName = str(seo?.siteName) || "Tekzo";

    return {
      title,
      description,
      keywords,
      metadataBase: new URL(baseUrl),
      alternates: { canonical },
      openGraph: {
        title,
        description,
        url: canonical,
        siteName,
        type: "website",
        locale: "en_US",
        ...(ogImage ? { images: [{ url: ogImage, alt: title }] } : {}),
      },
      twitter: {
        card: "summary_large_image",
        title,
        description,
        ...(ogImage ? { images: [ogImage] } : {}),
        site: "@tekzobd",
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
  } catch (error) {
    unstable_rethrow(error);
    console.error("Error generating metadata for category:", error);

    // Fallback metadata in case of error
    const baseUrl = (process.env.NEXT_PUBLIC_URL || "https://www.tekzo.com.bd").replace(/\/$/, "");

    return {
      title: "Shop Tech Products",
      description: "Explore phones, gadgets and accessories at TEKZO, with delivery across Bangladesh.",
      metadataBase: new URL(baseUrl),
    };
  }
}
