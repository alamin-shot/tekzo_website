import type { Metadata } from "next";
import type { SearchPageProps } from "@/types/route";
import { rec } from "@/lib/json";
import { getUsedDevices } from "@/services/api";
import { buildUsedDeviceQuery } from "@/services/api/queries/usedDeviceQuery";
import { str } from "@/lib/render";
import { priceTitle } from "@/lib/seo/priceTitle";
import { tagsOr, withoutSiteName } from "@/lib/seo/metadata";
import { pagedCanonical, pagedTitle } from "@/lib/seo/pagination";

// Dynamic SEO Metadata
export async function generateMetadata({ searchParams }: SearchPageProps): Promise<Metadata> {
  const query = await searchParams;
  const result = rec(await getUsedDevices(buildUsedDeviceQuery({ page: 1 })));
  const seo = rec(result?.seoData);
  const lastPage = rec(result?.pagination)?.last_page;

  const title = pagedTitle(priceTitle(withoutSiteName(str(seo?.title)), "Used Phone"), query, lastPage);
  const description = seo?.description ? str(seo.description) : "";
  const keywords = tagsOr(seo?.tags, []);
  const canonical = pagedCanonical(str(seo?.canonical) || "/used-device", query, lastPage);
  const ogImage = str(seo?.logo) || "/all-product-banner.webp";
  const siteName = str(seo?.siteName) || "Tekzo";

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
