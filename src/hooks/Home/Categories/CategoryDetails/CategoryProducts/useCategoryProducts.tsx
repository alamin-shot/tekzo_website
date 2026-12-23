import { useSearchParams } from "next/navigation";
import { useState, useEffect, useMemo } from "react";
import { fieldsOf, spreadList, rec } from "@/lib/json";

interface UseCategoryProductsParams {
  product: unknown;
  isSearching: boolean;
}

export function useCategoryProducts({ product, isSearching }: UseCategoryProductsParams) {
  const searchParams = useSearchParams();
  const [isLoading, setIsLoading] = useState(false);

  // Get filter values from URL
  const minPrice = searchParams.get("min_price") || "";
  const maxPrice = searchParams.get("max_price") || "";
  const sortBy = searchParams.get("sort_by") || "";
  const stock = searchParams.get("stock") || "";
  const search = searchParams.get("search") || "";

  // Show loading state when filter params change (set during render, not in
  // an effect). The server-rendered products show as-is on first load.
  const filterKey = [minPrice, maxPrice, sortBy, stock, search].join("\u0000");
  const [loadingKey, setLoadingKey] = useState(filterKey);
  if (filterKey !== loadingKey) {
    setLoadingKey(filterKey);
    setIsLoading(true);
  }

  useEffect(() => {
    if (!isLoading) return;
    // Slightly longer delay for smoother transition
    const timer = setTimeout(() => setIsLoading(false), 400);
    return () => clearTimeout(timer);
  }, [isLoading, filterKey]);

  // Returns the falsy `url` itself (rendered by `&&` below) or the match result.
  const isValidImage = (url: unknown): unknown => {
    return url && typeof url === "string" && url.match(/^https?:\/\/.*\.(?:png|jpg|jpeg|gif|webp|svg)$/i);
  };

  // Skeleton Card Component
  const SkeletonCard = () => (
    <div className="bg-white rounded-2xl lg:rounded-3xl p-3 border border-gray-100 animate-pulse flex flex-col justify-between shadow-xs">
      <div className="aspect-square bg-gray-200 rounded-xl lg:rounded-2xl mb-3 w-full" />
      <div className="space-y-2">
        <div className="h-4 bg-gray-200 rounded-md w-3/4" />
        <div className="h-3.5 bg-gray-100 rounded-md w-1/2" />
        <div className="flex justify-between items-center mt-3 pt-1">
          <div className="h-5 bg-gray-200 rounded-md w-20" />
          <div className="h-8 w-8 bg-gray-100 rounded-full" />
        </div>
      </div>
    </div>
  );

  // `product.products` in the dependency list threw for a null product; kept.
  const products = fieldsOf(product).products;

  // The API filters and orders the list (sold-out last on price sorts);
  // it is shown as returned.
  const filteredProducts = useMemo(() => (products ? spreadList(products) : []), [products]);
  const showSkeleton = isLoading || isSearching;
  const info = rec(product);

  return { showSkeleton, SkeletonCard, filteredProducts, isValidImage, info };
}
