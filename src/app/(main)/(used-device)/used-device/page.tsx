import { getGroupedPreOwnedProducts, getUsedDevices } from "@/services/api";
import PriceTable from "@/Components/ReuseableComponent/PriceTable";
import { usedPriceRows } from "@/helpers/UsedDevice/usedPriceRows.helpers";
import PageDescription from "@/Components/ReuseableComponent/PageDescription";
import WhyChooseSection from "@/Components/UsedDevice/WhyChooseSection/WhyChooseSection";
import type { SearchPageProps } from "@/types/route";
import { rec } from "@/lib/json";
import { buildUsedDeviceQuery } from "@/services/api/queries/usedDeviceQuery";
import Section from "@/Components/UsedDevice/UsedDevicePage/Section";
export { generateMetadata } from "@/services/metadata/usedDevice.metadata";

// ✅ SSR — fetch on server with all filter parameters, pass to client
export default async function Page({ searchParams }: SearchPageProps) {
  const params = await searchParams;
  const currentPage = Number(params?.page) || 1;
  const selectedBrand = params?.brand || null;
  const selectedCategory = params?.category || null;
  const searchTerm = params?.search || "";
  const minPrice = params?.min_price || null;
  const maxPrice = params?.max_price || null;
  const sortBy = params?.sort_by || null;
  const stock = params?.stock || null;

  // 48 is the API's largest page, 50 the most phones per model: enough for the lowest price of each
  const [devices, grouped] = await Promise.all([getUsedDevices(
    buildUsedDeviceQuery({
      page: currentPage,
      brand: selectedBrand,
      category: selectedCategory,
      search: searchTerm,
      min_price: minPrice,
      max_price: maxPrice,
      stock,
      sort_by: sortBy,
    }),
  ), getGroupedPreOwnedProducts(1, 48, 50)]);
  const result = rec(devices);

  const products = result?.pre_owneds ?? [];
  const filterData = result?.brands ?? [];
  // `categories` (fixed name); `categoryes` is the old misspelled key, still sent for now.
  const categories = result?.categories ?? result?.categoryes ?? [];
  const seo = rec(result?.seoData);
  const pagination = result?.pagination;

  return (
    <>
      <Section
        products={products}
        seo={seo}
        pagination={pagination}
        currentPage={currentPage}
        filterData={filterData}
        categories={categories}
        selectedBrand={selectedBrand}
        selectedCategory={selectedCategory}
        searchTerm={searchTerm}
        minPrice={minPrice}
        maxPrice={maxPrice}
        sortBy={sortBy}
        stock={stock}
      />

      <PriceTable
        id="used-price-list"
        title="Used phone price list in Bangladesh"
        columns={["Model", "Price from", "Phones available"]}
        rows={usedPriceRows(rec(grouped)?.groups)}
      />

      <WhyChooseSection brandName={seo?.siteName || "Tekzo"} />

      <PageDescription
        title="Learn More About Pre-Owned Devices"
        description={seo?.long_description}
      />
    </>
  );
}
