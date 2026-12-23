import Banner from "@/Components/ReuseableComponent/Banner";
import ProductListJsonLd from "@/Components/SEO/ProductListJsonLd";
import Breadcrumbs from "@/Components/ReuseableComponent/Breadcrumbs";
import PageDescription from "@/Components/ReuseableComponent/PageDescription";
import RefurbishedProductGrid from "@/Components/Refurbished/RefurbishedProductGrid";
import { getRefurbishedBrands, getRefurbishedProducts, getSeoPage } from "@/services/api";
import type { SearchPageProps } from "@/types/route";
import { rec } from "@/lib/json";
export { generateMetadata } from "@/services/metadata/refurbished.metadata";

export const revalidate = 3600;

// ─── Page Component ───────────────────────────────────────
export default async function RefurbishedPage({ searchParams }: SearchPageProps) {
  const params = await searchParams;
  const currentBrand = params?.brand || "";
  const searchQuery = params?.search || "";

  // Fetch refurbished brands, category SEO, and refurbished smartphone products in parallel
  const [brands, refurbishedResult, seoRaw] = await Promise.all([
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
    getSeoPage("refurbished"),
  ]);

  // /refurbisheds has no seoData; the admin's SEO for this page is its own record.
  const seoData = rec(seoRaw);
  const allProducts = refurbishedResult?.products || refurbishedResult?.data || [];

  return (
    <div>
      <div className="overflow-visible">
        <ProductListJsonLd products={allProducts} path="/refurbished" name="Refurbished Smartphones" />
        <Banner image={seoData?.banner || "/all-product-banner.webp"} title="Refurbished Smartphones" />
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
