import Breadcrumbs from "@/Components/ReuseableComponent/Breadcrumbs";
import CatalogLayout from "@/Components/Catalog/CatalogLayout";
import ShopHeaderWithFilter from "@/Components/Shop/ShopHeaderWithFilter";
import { totalOf, pricesOf } from "@/helpers/Catalog/catalogFilters";
import { rec, lengthOpt, fieldsOf } from "@/lib/json";
import ShopProducts from "@/Components/Shop/ShopProducts";
import CatalogEmptyState from "@/Components/Catalog/CatalogEmptyState";
import Pagination from "@/Components/Shop/Pagination";
import PageDescription from "@/Components/ReuseableComponent/PageDescription";
import type { JsonRecord } from "@/types/json";

interface ShopSectionProps {
  brands: unknown;
  categories: unknown;
  shop: JsonRecord | undefined;
  shopProducts: unknown;
  currentPage: number;
  seoData: JsonRecord | undefined;
}

export default function ShopSection({
  brands,
  categories,
  shop,
  shopProducts,
  currentPage,
  seoData,
}: ShopSectionProps) {
  return (
    <main>
      <Breadcrumbs />


      {/* Catalog shell: filter sidebar (search, category, brand, availability, price) + sort, chips and grid */}
      <CatalogLayout
        hero={<ShopHeaderWithFilter />}
        brands={brands}
        categories={categories}
        title="All products"
        total={totalOf(rec(rec(shop?.products)?.pagination), rec(shop?.products)?.data)}
        prices={pricesOf(rec(shop?.products)?.data)}
      >
        {/* (`x?.length > 0` applies ToNumber to the length, as Number() does) */}
        {Number(lengthOpt(rec(shop?.products)?.data)) > 0 ? (
          <ShopProducts shopProducts={fieldsOf(shopProducts).products} />
        ) : (
          <CatalogEmptyState />
        )}

        {/* (`shopProducts.products` threw for a null result; fieldsOf keeps that) */}
        <Pagination
          shopProducts={fieldsOf(shopProducts).products}
          currentPage={currentPage}
        />
      </CatalogLayout>

      {/* Page Description */}
      <PageDescription
        title="Learn More About Tekzo Shop"
        description={seoData?.page_description}
      />
    </main>
  );
}
