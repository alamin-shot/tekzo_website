import { lengthStrict, mapList, rec } from "@/lib/json";
import { keyFrom, str, nodeOf } from "@/lib/render";
import Image from "next/image";
import type { useProductComparisonHero } from "@/Components/Comparison/ProductComparisonHero/hooks/useProductComparisonHero";

interface ResultsAreaListProps {
  productComparisonHero: ReturnType<typeof useProductComparisonHero>;
}

export default function ResultsAreaList({ productComparisonHero }: ResultsAreaListProps) {
  const {
    isLoading, searchResults, handleSelectProduct, detailsLoading, hasSearched,
    searchError, searchQuery,
  } = productComparisonHero;

  return (
    <div className="mt-5 min-h-52">
      {isLoading ? (
        <div className="grid gap-3 md:grid-cols-3">
          {Array.from({ length: 6 }).map((_, i) => (
            <div key={i} className="h-36 rounded-2xl bg-gray-100 animate-pulse" />
          ))}
        </div>
      ) : Number(lengthStrict(searchResults)) > 0 ? (
        <div className="grid gap-3 grid-cols-2 md:grid-cols-3 max-h-[55vh] overflow-y-auto no-scrollbar pr-1">
          {mapList(searchResults, (product) => (
            <button
              key={keyFrom(rec(product)?.id || rec(product)?.slug || rec(product)?.product_name)}
              type="button"
              onClick={() => handleSelectProduct(product)}
              disabled={detailsLoading.some(Boolean)}
              className="group text-left rounded-2xl border border-gray-200 p-3 bg-white hover:border-secondary hover:shadow-md transition disabled:cursor-not-allowed disabled:opacity-60"
            >
              <div className="relative aspect-square mb-3 overflow-hidden rounded-xl bg-gray-50">
                <Image
                  src={str(rec(product)?.product_image) || "/placeholder.jpg"}
                  alt={str(rec(product)?.product_name || "product") ?? ""}
                  fill
                  sizes="(max-width: 768px) 50vw, 25vw"
                  className="object-contain p-2"
                />
              </div>
              <h3 className="text-xs font-semibold text-gray-900 line-clamp-2 mb-1">{nodeOf(rec(product)?.product_name || rec(product)?.name)}</h3>
              <p className="text-xs text-gray-400 mb-1">{nodeOf(rec(product)?.category_name || rec(rec(product)?.category)?.name || "")}</p>
            </button>
          ))}
        </div>
      ) : hasSearched && !searchError ? (
        <div className="rounded-2xl border border-dashed border-gray-200 bg-gray-50 p-10 text-center text-gray-500 text-sm">
          No products found for <span className="font-semibold text-gray-800">&ldquo;{searchQuery}&rdquo;</span>.
        </div>
      ) : !searchError ? (
        <div className="rounded-2xl border border-dashed border-gray-200 bg-gray-50 p-10 text-center text-gray-400 text-sm">Start typing to search products for comparison.</div>
      ) : null}
    </div>
  );
}
