import type { ParamsOnlyProps } from "@/types/route";
import type { Metadata } from "next";
import { unstable_rethrow } from "next/navigation";
import { rec } from "@/lib/json";
import { getBrandProducts } from "@/lib/api";
import { str } from "@/lib/render";
import { tagsOr, absoluteOgImage } from "@/lib/seo/metadata";

// ─── Dynamic Metadata ─────────────────────────────────────
export async function generateMetadata({ params }: ParamsOnlyProps): Promise<Metadata> {
  try {
    const { slug } = await params;
    const data = rec(await getBrandProducts(slug));
    const seo = rec(data?.seoData);
    const baseUrl = (process.env.NEXT_PUBLIC_URL || "https://www.tekzo.com.bd").replace(/\/$/, "");

    // Build fallback title and description
    // (template strings and the keyword list stringify the name, as String() does)
    const brandName = String(data?.name || slug.replace(/-/g, " "));
    const title = str(seo?.title) || `${brandName} Products - Shop Authentic & Original | Tekzo`;
    const description =
      str(seo?.description) || str(data?.description) || `Shop genuine ${brandName} products at Tekzo. Authorized dealer offering authentic products, official warranty, and competitive prices in Bangladesh.`;

    const keywords = tagsOr(seo?.tags, [brandName, "tekzo", "bangladesh", "authorized dealer"]);

    const canonical = str(seo?.canonical) || `${baseUrl}/brands/${slug}`;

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
      title: "Brand Products - Tekzo",
      description: "Shop authentic brand products at Tekzo. Authorized dealer with genuine products, warranty, and best prices in Bangladesh.",
      metadataBase: new URL(baseUrl),
    };
  }
}
