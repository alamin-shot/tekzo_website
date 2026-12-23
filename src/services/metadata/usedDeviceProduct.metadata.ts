import type { SlugPageProps } from "@/types/route";
import type { Metadata } from "next";
import { fieldsOf, rec } from "@/lib/json";
import { getUsedDeviceProduct } from "@/services/api";
import { str } from "@/lib/render";
import { tagsOr, withoutSiteName } from "@/lib/seo/metadata";

// ─── Dynamic Metadata ─────────────────────────────────────
// Added searchParams here so SEO matches the specific preOwnedId
export async function generateMetadata({ params, searchParams }: SlugPageProps): Promise<Metadata> {
  const { slug } = await params;
  const { preOwnedId } = fieldsOf(await searchParams);

  const data = rec(await getUsedDeviceProduct(slug, preOwnedId));
  const seo = rec(data?.seoData);

  const title = withoutSiteName(str(seo?.title)) || str(data?.product_name);
  const description = str(seo?.description) || "";
  const keywords = tagsOr(seo?.tags, []);
  const baseUrl = (process.env.NEXT_PUBLIC_URL || "https://www.tekzo.com.bd").replace(/\/$/, "");
  // Each preOwnedId is a distinct listing (own condition/price/SEO), so keep
  // it in the fallback canonical rather than collapsing to the bare slug.
  // Always this page's own URL — the API's seo.canonical used to point at
  // /product/{slug}, a different page.
  const canonical = `${baseUrl}/used-device/product/${slug}${preOwnedId ? `?preOwnedId=${String(preOwnedId)}` : ""}`;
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
      images: [{ url: ogImage, alt: title }],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [ogImage],
    },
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
