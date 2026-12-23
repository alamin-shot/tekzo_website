import type { Metadata } from "next";
import { rec } from "@/lib/json";
import { getUsedDevices } from "@/lib/api";
import { buildUsedDeviceQuery } from "@/app/(main)/(used-device)/used-device/_components/page.helpers";
import { str } from "@/lib/render";
import { tagsOr } from "@/lib/seo/metadata";

// Dynamic SEO Metadata
export async function generateMetadata(): Promise<Metadata> {
  const result = rec(await getUsedDevices(buildUsedDeviceQuery({ page: 1 })));
  const seo = rec(result?.seoData);

  const title = str(seo?.title) || "Used Devices";
  const description = seo?.description ? str(seo.description) : "";
  const keywords = tagsOr(seo?.tags, []);
  const canonical = str(seo?.canonical) || "/used-device";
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
