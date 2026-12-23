import { nodeOf } from "@/lib/render";
import Filter from "@/Components/Shop/Filter";
import { totalOf, pricesOf } from "@/helpers/Catalog/catalogFilters";
import { rec, spreadList } from "@/lib/json";
import { Suspense } from "react";
import Loader from "@/Components/Loader/Loader";
import ShopProducts from "@/Components/Shop/ShopProducts";
import NoProductFound from "@/Components/ReuseableComponent/NoProductFound";
import Pagination from "@/Components/Shop/Pagination";

interface SearchPageResultsProps {
  searchQuery: {};
  normalisedProducts: unknown;
  currentPage: number;
  hasProducts: boolean;
}

export default function SearchPageResults({ searchQuery, normalisedProducts, currentPage, hasProducts }: SearchPageResultsProps) {
  return (
    <main>
      {/* Search heading */}
      <div className="my-container mt-6 mb-2">
        {searchQuery ? (
          <p className="text-gray-500 text-sm mt-10 mb-5">
            Showing results for{" "}
            <span className="font-semibold text-gray-900">
              &ldquo;{nodeOf(searchQuery)}&rdquo;
            </span>
          </p>
        ) : (
          <p className="text-gray-500 text-sm">
            Enter a search term to find products.
          </p>
        )}
      </div>

      <Filter
        title="Search results"
        total={totalOf(rec(normalisedProducts)?.pagination, rec(normalisedProducts)?.data)}
        prices={pricesOf(spreadList(rec(normalisedProducts)?.data ?? []))}
        searchPlaceholder="Search all products…"
      >
        <Suspense key={`${searchQuery}-${currentPage}`} fallback={<Loader />}>
          {hasProducts ? (
            <ShopProducts shopProducts={normalisedProducts} />
          ) : (
            <>
              <title>No Products Found - Tekzo</title>
              <NoProductFound />
            </>
          )}

          <Pagination shopProducts={normalisedProducts} currentPage={currentPage} />
        </Suspense>
      </Filter>
    </main>
  );
}
