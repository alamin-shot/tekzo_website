import Banner from "@/Components/ReuseableComponent/Banner";
import { getGroupedPreOwnedProducts, getPreOwnedBrands } from "@/lib/api";
import type { SearchPageProps } from "@/types/route";
import { fieldsOf, rec, requireString } from "@/lib/json";
import MarketplaceList from "@/app/(main)/(used-device)/marketplace/_components/MarketplaceList";
export { generateMetadata } from "@/app/(main)/(used-device)/marketplace/_components/page.metadata";

export const revalidate = 3600;

// Server Component - No "use client" directive
export default async function Marketplace({ searchParams }: SearchPageProps) {
  const { page, brand } = await searchParams;
  const currentPage = Number(page) || 1;
  const selectedBrandSlugs = brand
    ? requireString(brand).split(",").filter(Boolean)
    : undefined;

  const [brands, groupedRaw] = await Promise.all([
    getPreOwnedBrands(),
    getGroupedPreOwnedProducts(
      currentPage,
      undefined,
      undefined,
      selectedBrandSlugs,
    ),
  ]);
  const { groups, pagination, seoData: seoRaw } = fieldsOf(groupedRaw);
  const seoData = rec(seoRaw);

  return (
    <div>
      <Banner
        image={seoData?.banner || "/all-product-banner.webp"}
        title={seoData?.title || "TEKZO Marketplace"}
      />

      <MarketplaceList
        brands={brands}
        groups={groups}
        pagination={pagination}
        currentPage={currentPage}
        seoData={seoData}
      />
    </div>
  );
}
