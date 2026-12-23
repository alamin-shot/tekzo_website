import type { ParamsOnlyProps } from "@/types/route";
import type { Metadata } from "next";
import { getBlogBySlug } from "@/services/api";
import { rec } from "@/lib/json";
import { str } from "@/lib/render";
import { tagsOr } from "@/lib/seo/metadata";

export async function generateMetadata({ params }: ParamsOnlyProps): Promise<Metadata> {
  const { slug } = await params;
  const post = await getBlogBySlug(slug);
  const seoData = rec(post)?.seoData;

  if (!post || !seoData) return {};
  // a truthy primitive seoData has no fields, as before
  const seo = rec(seoData);

  return {
    title: str(seo?.title),
    description: str(seo?.description),
    keywords: tagsOr(seo?.tags, []),
    openGraph: {
      title: str(seo?.title),
      description: str(seo?.description),
      url: str(seo?.canonical),
      locale: "en_US",
      siteName: str(seo?.siteName),
      images: [{ url: str(seo?.ogImage || "/blog.jpeg") ?? "", width: 1200, height: 630, alt: str(seo?.title) }],
    },
    twitter: {
      card: "summary_large_image",
      title: str(seo?.title),
      description: str(seo?.description),
      images: [str(seo?.ogImage || "/blog.jpeg") ?? ""],
    },
    alternates: {
      canonical: str(seo?.canonical),
    },
  };
}
