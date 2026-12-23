import type { useCategoryProducts } from "@/hooks/Home/Categories/CategoryDetails/CategoryProducts/useCategoryProducts";

export type CategoryProductsSectionProps = Pick<
  ReturnType<typeof useCategoryProducts>,
  | "filteredProducts" | "isValidImage" | "info"
> & {
  fromCategory: unknown;
  pagination: unknown;
  currentPage: number;
};
