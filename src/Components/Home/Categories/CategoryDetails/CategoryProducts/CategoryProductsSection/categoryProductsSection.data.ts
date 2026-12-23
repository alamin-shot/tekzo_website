import type { useCategoryProducts } from "@/Components/Home/Categories/CategoryDetails/CategoryProducts/hooks/useCategoryProducts";

export type CategoryProductsSectionProps = Pick<
  ReturnType<typeof useCategoryProducts>,
  | "filteredProducts" | "isValidImage" | "info"
> & {
  fromCategory: unknown;
  pagination: unknown;
  currentPage: number;
};
