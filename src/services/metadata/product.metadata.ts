import type { ParamsOnlyProps } from "@/types/route";
import type { Metadata } from "next";
import { unstable_rethrow } from "next/navigation";
import { rec, requireString, isList } from "@/lib/json";
import { getProduct } from "@/services/api";
import { str } from "@/lib/render";
import { hasPrice, priceTitle } from "@/lib/seo/priceTitle";
import { dealerNote } from "@/helpers/dealerNote";
import { tagsOr, absoluteOgImage, withoutSiteName } from "@/lib/seo/metadata";

// ─── Dynamic Metadata ─────────────────────────────────────
export async function generateMetadata({ params }: ParamsOnlyProps): Promise<Metadata> {
  try {
    const { productDetails } = await params;
    const data = rec(await getProduct(productDetails));
    const seo = rec(data?.seoData);
    const baseUrl = (
      process.env.NEXT_PUBLIC_URL || "https://www.tekzo.com.bd"
    ).replace(/\/$/, "");

    // Build fallback title and description
    const ownTitle = withoutSiteName(str(seo?.title)) || str(data?.product_name);
    const title = ownTitle && hasPrice(data?.variants) ? priceTitle(ownTitle, str(data?.product_name) || ownTitle) : ownTitle || `Product - ${productDetails}`;
    // `.substring` on a truthy non-string threw; kept
    const description =
      str(seo?.description) ||
      (data?.short_description
        ? requireString(data.short_description).substring(0, 160)
        : "") ||
      `Shop ${String(data?.product_name || productDetails)} at TEKZO, with its price in taka and delivery across Bangladesh.${dealerNote(rec(data?.brand)?.name)}`;

    const keywords = tagsOr(seo?.tags, [data?.product_name, data?.brand_name, "tekzo"].filter(Boolean).map(String));

    // preOwnedId/utm_source/etc. query variants are the same product page —
    // always canonicalize to the clean URL so they aren't flagged as duplicates.
    const canonical = str(seo?.canonical) || `${baseUrl}/product/${productDetails}`;

    // Get image - ensure it's an absolute URL
    // Convert relative URLs to absolute URLs
    const ogImage = absoluteOgImage(
      seo?.ogImage ||
      data?.image ||
      data?.thumbnail ||
      "/all-product-banner.webp", baseUrl) ?? "";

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
        locale: "en_US",
        images: [{ url: ogImage, alt: title }],
      },
      twitter: {
        card: "summary_large_image",
        title,
        description,
        images: [ogImage],
        site: "@tekzobd",
      },
      other: { "content-signal": "search=yes,ai-train=no" },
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
    console.error("Error generating metadata for product:", error);

    // Fallback metadata in case of error
    const baseUrl = (
      process.env.NEXT_PUBLIC_URL || "https://www.tekzo.com.bd"
    ).replace(/\/$/, "");

    return {
      title: "Product",
      description:
        "Shop phones, gadgets and accessories at TEKZO, with delivery across Bangladesh.",
      metadataBase: new URL(baseUrl),
    };
  }
}
