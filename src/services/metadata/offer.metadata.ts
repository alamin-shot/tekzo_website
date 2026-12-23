import type { SlugPageProps } from "@/types/route";
import type { Metadata } from "next";
import { getOfferWithProducts } from "@/services/api";
import { rec } from "@/lib/json";
import { str } from "@/lib/render";
import { plainDescription } from "@/helpers/plainDescription";
import { pagedCanonical, pagedTitle } from "@/lib/seo/pagination";

export async function generateMetadata({ params, searchParams }: SlugPageProps): Promise<Metadata> {
  const { slug } = await params;
  const resolvedSearchParams = await searchParams;
  const currentPage = Number(resolvedSearchParams?.page) || 1;

  // Same args as the page body's call below so React's cache() dedupes this
  // into a single request instead of firing two origin API calls.
  const data = await getOfferWithProducts(slug, currentPage, resolvedSearchParams);
  const offer = rec(rec(data)?.offer);
  const lastPage = rec(rec(data)?.pagination)?.last_page;
  return {
    title: pagedTitle(str(offer?.title) ?? "Offer", resolvedSearchParams, lastPage),
    description: plainDescription(offer?.description),
    openGraph: {
      title: str(offer?.title) ?? "Offer",
      description: plainDescription(offer?.description),
      images: [
        {
          // A missing banner leaves url empty; Next skips images without one, as before.
          url: str(offer?.banner) ?? "",
          width: 800,
          height: 600,
          alt: str(offer?.title),
        },
      ],
      type: "website",
      siteName: "Tekzo",
    },
    twitter: {
      card: "summary_large_image",
      title: str(offer?.title) ?? "Offer",
      description: plainDescription(offer?.description),
      images: [
        {
          url: str(offer?.banner) ?? "",
          width: 800,
          height: 600,
          alt: str(offer?.title),
        },
      ],
    },

    alternates: {
      canonical: pagedCanonical(`https://www.tekzo.com.bd/shop/offer/${slug}`, resolvedSearchParams, lastPage),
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
