import Breadcrumbs from "@/Components/ReuseableComponent/Breadcrumbs";
import MarketplaceHeader from "@/Components/Marketplace/MarketplaceHeader";
import MobileFilterButton from "@/Components/Marketplace/MobileFilterButton";
import FilterSidebar from "@/Components/Marketplace/FilterSidebar";
import { lengthStrict, mapList, fieldsOf } from "@/lib/json";
import ProductSection from "@/Components/Marketplace/ProductSection";
import { idKey } from "@/lib/render";
import NoProductFound from "@/Components/ReuseableComponent/NoProductFound";
import Pagination from "@/Components/Shop/Pagination";
import PageDescription from "@/Components/ReuseableComponent/PageDescription";
import type { JsonRecord } from "@/types/json";

interface MarketplaceListProps {
  brands: unknown;
  groups: unknown;
  pagination: unknown;
  currentPage: number;
  seoData: JsonRecord | undefined;
}

export default function MarketplaceList({ brands, groups, pagination, currentPage, seoData }: MarketplaceListProps) {
  return (
    <div className="">
      <Breadcrumbs />

      <main className="">
        {/* Marketplace Header with Logo, Title & Links */}
        <MarketplaceHeader />

        {/* Mobile Filter Button - Client Component */}
        <MobileFilterButton brands={brands} />

        {/* Layout with Sidebar and Products */}
        <div className="flex gap-8 items-start">
          {/* Filter Sidebar - Client Component for interactivity */}
          <FilterSidebar brands={brands} />

          {/* Products Section - Server Component */}
          <div className="flex-1 min-w-0">
            {Number(lengthStrict(groups)) > 0 ? (
              mapList(groups, (group) => {
                const { product, preOwneds } = fieldsOf(group);
                return (
                <ProductSection
                  key={idKey(product)}
                  title={fieldsOf(product).name}
                  products={preOwneds}
                  slug={fieldsOf(product).slug}
                />
              );
              })
            ) : (
              <NoProductFound />
            )}

            <Pagination
              shopProducts={{ pagination }}
              currentPage={currentPage}
            />
          </div>
        </div>
      </main>
      <PageDescription
        title="Learn More About Tekzo Marketplace"
        description={seoData?.page_description}
      />
    </div>
  );
}
