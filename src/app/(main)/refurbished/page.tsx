import Banner from "@/Components/ReuseableComponent/Banner";
import ProductListJsonLd from "@/Components/SEO/ProductListJsonLd";
import Breadcrumbs from "@/Components/ReuseableComponent/Breadcrumbs";
import PageDescription from "@/Components/ReuseableComponent/PageDescription";
import RefurbishedProductGrid from "@/Components/Refurbished/RefurbishedProductGrid";
import { getRefurbishedBrands, getRefurbishedProducts } from "@/lib/api";
import type { SearchPageProps } from "@/types/route";
import { rec } from "@/lib/json";
export { generateMetadata } from "@/app/(main)/refurbished/_components/page.metadata";

export const revalidate = 3600;

// ─── Page Component ───────────────────────────────────────
export default async function RefurbishedPage({ searchParams }: SearchPageProps) {
  const params = await searchParams;
  const currentBrand = params?.brand || "";
  const searchQuery = params?.search || "";

  // Fetch refurbished brands, category SEO, and refurbished smartphone products in parallel
  const [brands, refurbishedResult] = await Promise.all([
    getRefurbishedBrands(),
    // filters + paging go to the API (max 48 per page); the list comes back filtered and sorted
    getRefurbishedProducts({
      per_page: 48,
      page: params?.page || "",
      brand: currentBrand,
      search: searchQuery,
      stock: params?.stock || "",
      sort_by: params?.sort_by || "",
      min_price: params?.min_price || "",
      max_price: params?.max_price || "",
    }),
  ]);

  // Bug kept (N21): this read `.data` off the fetcher function itself, so seoData is always undefined
  // and the banner / title / description fallbacks always render.
  const seoData = rec(undefined);
  const allProducts = refurbishedResult?.products || refurbishedResult?.data || [];

  return (
    <div>
      <div className="overflow-visible">
        <ProductListJsonLd products={allProducts} path="/refurbished" name={seoData?.title || "Refurbished Smartphones"} />
        <Banner image={seoData?.banner || "/all-product-banner.webp"} title={seoData?.title || "Refurbished Smartphones"} />
      </div>
      <main>
        <Breadcrumbs />
        <RefurbishedProductGrid initialProducts={allProducts} pagination={refurbishedResult?.pagination} currentPage={Number(params?.page) || 1} brands={brands} initialBrand={currentBrand} initialSearch={searchQuery} />
      </main>
      <PageDescription
        title="Learn More About Our Refurbished Smartphones"
        description={
          seoData?.page_description ||
          "Explore our selection of certified refurbished smartphones. Each device undergoes rigorous testing, multi-point quality inspection, and official certification to guarantee reliable performance, battery health, and original hardware integrity at an accessible price."
        }
      />
    </div>
  );
}
