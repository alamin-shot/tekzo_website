import type { ParamsOnlyProps } from "@/types/route";
import type { Metadata } from "next";
import { getPolicyBySlug } from "@/services/api";
import { rec } from "@/lib/json";
import { str } from "@/lib/render";
import { tagsOr } from "@/lib/seo/metadata";

export async function generateMetadata({ params }: ParamsOnlyProps): Promise<Metadata> {
  const { slug } = await params;
  const data = await getPolicyBySlug(slug);
  const seo = rec(rec(data)?.seoData);

  const title = str(seo?.title) || str(rec(data)?.name) || "Store Policy";
  const description = str(seo?.description) || `Read the ${title} of TEKZO Bangladesh.`;
  const keywords = tagsOr(seo?.tags, []);
  const baseUrl = (process.env.NEXT_PUBLIC_URL || "https://www.tekzo.com.bd").replace(/\/$/, "");
  const canonical = str(seo?.canonical) || `${baseUrl}/policy/${slug}`;
  const ogImage = str(seo?.ogImage) || "/loginPage/contact-about-bg.webp";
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
