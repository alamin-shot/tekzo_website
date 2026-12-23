import UsedDeviceClient from "@/Components/UsedDevice/UsedDeviceClient";
import type { JsonRecord } from "@/types/json";

interface SectionProps {
  products: {};
  seo: JsonRecord | undefined;
  pagination: unknown;
  currentPage: number;
  filterData: {};
  categories: {};
  selectedBrand: {} | null;
  selectedCategory: {} | null;
  searchTerm: {};
  minPrice: {} | null;
  maxPrice: {} | null;
  sortBy: {} | null;
  stock: {} | null;
}

export default function Section({
  products,
  seo,
  pagination,
  currentPage,
  filterData,
  categories,
  selectedBrand,
  selectedCategory,
  searchTerm,
  minPrice,
  maxPrice,
  sortBy,
  stock,
}: SectionProps) {
  return (
    <UsedDeviceClient
      initialProducts={products}
      seoData={seo}
      pagination={pagination}
      currentPage={currentPage}
      filterData={filterData}
      categories={categories}
      selectedBrand={selectedBrand}
      selectedCategory={selectedCategory}
      searchTerm={searchTerm}
      currentFilters={{
        min_price: minPrice || "",
        max_price: maxPrice || "",
        sort_by: sortBy || "",
        brand: selectedBrand || "",
        category: selectedCategory || "",
        stock: stock || "",
      }}
    />
  );
}
