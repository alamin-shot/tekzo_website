import { getUsedDevices } from "@/lib/api";
import PageDescription from "@/Components/ReuseableComponent/PageDescription";
import WhyChooseSection from "@/Components/UsedDevice/WhyChooseSection/WhyChooseSection";
import type { SearchPageProps } from "@/types/route";
import { rec } from "@/lib/json";
import { buildUsedDeviceQuery } from "@/app/(main)/(used-device)/used-device/_components/page.helpers";
import Section from "@/app/(main)/(used-device)/used-device/_components/Section";
export { generateMetadata } from "@/app/(main)/(used-device)/used-device/_components/page.metadata";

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

  const result = rec(await getUsedDevices(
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
  ));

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

      <WhyChooseSection brandName={seo?.siteName || "Tekzo"} />

      <PageDescription
        title="Learn More About Pre-Owned Devices"
        description={seo?.long_description}
      />
    </>
  );
}
