import type { SlugPageProps } from "@/types/route";
import type { Metadata } from "next";
import { unstable_rethrow } from "next/navigation";
import { rec } from "@/lib/json";
import { getBrandProducts } from "@/services/api";
import { str } from "@/lib/render";
import { hasPrice, priceTitle } from "@/lib/seo/priceTitle";
import { dealerNote } from "@/helpers/dealerNote";
import { tagsOr, absoluteOgImage, withoutSiteName } from "@/lib/seo/metadata";
import { pagedCanonical, pagedTitle } from "@/lib/seo/pagination";

// ─── Dynamic Metadata ─────────────────────────────────────
export async function generateMetadata({ params, searchParams }: SlugPageProps): Promise<Metadata> {
  try {
    const { slug } = await params;
    const query = await searchParams;
    const data = rec(await getBrandProducts(slug));
    const seo = rec(data?.seoData);
    const lastPage = rec(data?.pagination)?.last_page;
    const baseUrl = (process.env.NEXT_PUBLIC_URL || "https://www.tekzo.com.bd").replace(/\/$/, "");

    // Build fallback title and description
    // (template strings and the keyword list stringify the name, as String() does)
    const brandName = String(data?.name || slug.replace(/-/g, " "));
    const ownTitle = withoutSiteName(str(seo?.title));
    // a title that is only the brand's name reads better as "Anker Products Price in Bangladesh"
    const shopTitle = ownTitle?.toLowerCase() === brandName.toLowerCase() ? undefined : ownTitle;
    const title = pagedTitle(hasPrice(data?.products) ? priceTitle(shopTitle, `${brandName} Products`) : ownTitle || `${brandName} Products`, query, lastPage);
    const description =
      str(seo?.description) || str(data?.description) || `Shop ${brandName} products at TEKZO, with prices in taka and delivery across Bangladesh.${dealerNote(brandName)}`;

    const keywords = tagsOr(seo?.tags, [brandName, "tekzo", "bangladesh", ...(dealerNote(brandName) ? ["authorised dealer"] : [])]);

    const canonical = pagedCanonical(str(seo?.canonical) || `${baseUrl}/brands/${slug}`, query, lastPage);

    // Get image - ensure it's an absolute URL
    // Convert relative URLs to absolute URLs
    const ogImage = absoluteOgImage(seo?.ogImage || data?.banner || data?.logo || "/all-product-banner.webp", baseUrl);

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
    console.error("Error generating metadata for brand:", error);

    // Fallback metadata in case of error
    const baseUrl = (process.env.NEXT_PUBLIC_URL || "https://www.tekzo.com.bd").replace(/\/$/, "");

    return {
      title: "Brand Products",
      description: "Shop phones, gadgets and accessories by brand at TEKZO, with delivery across Bangladesh.",
      metadataBase: new URL(baseUrl),
    };
  }
}
