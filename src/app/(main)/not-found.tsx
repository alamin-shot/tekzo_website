import type { Metadata } from "next";
import Banner from "@/Components/ReuseableComponent/Banner";
import FeatureProductAPI from "@/Components/FeatureProductFor404Page/FeatureProductAPI";
import ClientNotFoundContent from "@/Components/ErrorFallback/ClientNotFoundContent";

// The layout says "index, follow", and Next.js adds "noindex" to every 404 page
// by itself. Null takes the first one away, so only "noindex" is left.
export const metadata: Metadata = { robots: null };

export default function NotFound() {
  return (
    <>
      <title>404 Page Not Found - Tekzo</title>
      {/* h1 was never passed here; explicit undefined satisfies Banner's
          inferred (JS) props without changing what renders. */}
      <Banner
        image={"/all-product-banner.webp"}
        title={"not found page banner image"}
        h1={undefined}
      />
      <ClientNotFoundContent />
      <FeatureProductAPI />
    </>
  );
}
