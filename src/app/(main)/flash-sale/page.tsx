import Banner from "@/Components/ReuseableComponent/Banner";
import ProductListJsonLd from "@/Components/SEO/ProductListJsonLd";
import { getFlashSalePage } from "@/services/api/offers/flashSalePage";
import { DEFAULT_FLASH_SALE_SEO } from "@/data/FlashSale/flashSaleSeo.data";
import type { SearchPageProps } from "@/types/route";
import OfferEndingSection from "@/Components/FlashSale/OfferEndingSection";
export { generateMetadata } from "@/services/metadata/flashSale.metadata";

export const revalidate = 3600;

export default async function FlashSalePage({ searchParams }: SearchPageProps) {
  const resolvedSearchParams = await searchParams;
  const currentFilters = {
    min_price: resolvedSearchParams?.min_price || "",
    max_price: resolvedSearchParams?.max_price || "",
    sort_by: resolvedSearchParams?.sort_by || "",
    brand: resolvedSearchParams?.brand || "",
    category: resolvedSearchParams?.category || "",
    stock: resolvedSearchParams?.stock || "",
    search: resolvedSearchParams?.search || "",
  };

  // The API filters, searches and sorts (sold-out last on price sorts): each deal keeps that order.
  const { sections, rest, visible, description, seoData } = await getFlashSalePage(currentFilters);

  const seo = seoData || DEFAULT_FLASH_SALE_SEO;
  const pageDescription = description || seo?.page_description || "";

  const baseUrl = (process.env.NEXT_PUBLIC_URL || "https://www.tekzo.com.bd").replace(/\/$/, "");
  const canonicalUrl = seo?.canonical || `${baseUrl}/flash-sale`;

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: seo?.title || "Flash Sale Gadgets in Bangladesh",
    description: seo?.description,
    url: canonicalUrl,
    ...(seo?.banner ? { image: seo.banner } : {}),
  };

  return (
    <div className="min-h-screen">
      <ProductListJsonLd products={visible} path="/flash-sale" name={jsonLd.name} description={jsonLd.description} />
      <Banner
        image={seo?.banner || seo?.info_banner || "/flashsale/flashsale-cover.jpg"}
        title={seo?.title || "Flash Sale"}
        h1={undefined}
        hideImageOnMobile={undefined}
      />

      <OfferEndingSection
        seo={seo}
        currentFilters={currentFilters}
        sections={sections}
        rest={rest}
        visible={visible}
        pageDescription={pageDescription}
      />
    </div>
  );
}
