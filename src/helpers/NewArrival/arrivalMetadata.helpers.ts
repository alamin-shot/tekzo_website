import type { Metadata } from "next";
import { ARRIVALS_PATH } from "@/data/NewArrival/arrivalPage.data";
import { pagedCanonical, plainPage } from "@/lib/seo/pagination";
import type { SearchParamsRecord } from "@/types/route";

const DESCRIPTION = "Explore the latest new arrivals at Tekzo. Fresh smartphones, earbuds, smartwatches, and gadgets with official warranty.";
const IMAGE = "/sidebar-icons/offers.png";

/** Title and address of a visit. A filtered list, and a page past the last one, belong to the main address. */
export function arrivalMetadata(params: SearchParamsRecord | undefined, lastPage: unknown, failed: boolean): Metadata {
  const page = plainPage(params, lastPage);
  const title = `New Arrivals${page > 1 ? ` - Page ${page}` : ""} — Latest Tech Products`;
  const canonical = pagedCanonical(ARRIVALS_PATH, params, lastPage);
  return {
    title,
    description: DESCRIPTION,
    alternates: { canonical },
    openGraph: {
      title,
      description: DESCRIPTION,
      url: canonical,
      siteName: "Tekzo",
      type: "website",
      images: [{ url: IMAGE, width: 1200, height: 630, alt: "Tekzo New Arrivals" }],
    },
    twitter: { card: "summary_large_image", images: [IMAGE] },
    // Google must not replace the page it knows by an error message
    ...(failed ? { robots: { index: false, follow: true } } : {}),
  };
}
