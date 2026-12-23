"use client";

import CatalogEmptyState from "@/Components/Catalog/CatalogEmptyState";
import type { CategoryProductsProps } from "@/types/props/shop";
import { useCategoryProducts } from "@/Components/Home/Categories/CategoryDetails/CategoryProducts/hooks/useCategoryProducts";
import CategoryProductsSection from "@/Components/Home/Categories/CategoryDetails/CategoryProducts/CategoryProductsSection";


const CategoryProducts = ({ product, fromCategory, onFiltersChange, pagination, currentPage, isSearching = false }: CategoryProductsProps) => {
  const { showSkeleton, SkeletonCard, filteredProducts, isValidImage, info } = useCategoryProducts({ product, isSearching });

  return (
    <div className="relative">
      {showSkeleton ? (
        <div className="mt-6 lg:mt-8 xl:mt-10 overflow-x-clip">
          <div className="grid grid-cols-2 @3xl:grid-cols-3 @5xl:grid-cols-4 my-gap">
            {Array.from({ length: 8 }).map((_, i) => (
              <SkeletonCard key={i} />
            ))}
          </div>
        </div>
      ) : filteredProducts.length > 0 ? (
        <CategoryProductsSection
          filteredProducts={filteredProducts}
          fromCategory={fromCategory}
          isValidImage={isValidImage}
          info={info}
          pagination={pagination}
          currentPage={currentPage}
        />
      ) : (
        <>
          <title>No Products Found - Tekzo</title>

          <CatalogEmptyState />
        </>
      )}
    </div>
  );
};

export default CategoryProducts;
