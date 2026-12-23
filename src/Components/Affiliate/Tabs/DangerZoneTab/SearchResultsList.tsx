import TrackableProductItem from "@/Components/Affiliate/Tabs/DangerZoneTab/TrackableProductItem";
import { AlertCircle, Package } from "lucide-react";
import type { useDangerZoneTab } from "@/Components/Affiliate/Tabs/DangerZoneTab/hooks/useDangerZoneTab";

interface SearchResultsListProps {
  dangerZoneTab: ReturnType<typeof useDangerZoneTab>;
}

export default function SearchResultsList({ dangerZoneTab }: SearchResultsListProps) {
  const {
    productSearchResults, getProductImage, promotedProducts, isLight, handleAddFromSearch,
    hasSearchedProduct, isSearchingProduct, productSearchQuery,
  } = dangerZoneTab;

  return (
    <div className="space-y-2 max-h-[360px] overflow-y-auto pr-1">
      {productSearchResults.length > 0 ? (
        productSearchResults.map((product) => {
          const slug = product.slug || `product-${product.id}`;
          const name =
            product.product_name || product.name || "Store Product";
          const price = product.final_price || product.price || 0;
          const regularPrice =
            product.regular_price;
          const hasDiscount = regularPrice && regularPrice > price;
          const imageUrl = getProductImage(product);

          // Check if already actively running in tracking
          const isRunning = (promotedProducts || []).some(
            (p) =>
              (p.productSlug?.toLowerCase() === slug.toLowerCase() ||
                String(p.productId) === String(product.id)) &&
              p.status === "Running"
          );

          return (
            <TrackableProductItem
              key={product.id || slug}
              product={product}
              isLight={isLight}
              imageUrl={imageUrl}
              name={name}
              price={price}
              hasDiscount={hasDiscount}
              regularPrice={regularPrice}
              isRunning={isRunning}
              handleAddFromSearch={handleAddFromSearch}
            />
          );
        })
      ) : hasSearchedProduct && !isSearchingProduct ? (
        <div className={`py-8 text-center text-xs space-y-1 ${isLight ? "text-slate-500" : "text-dash-text-muted"}`}>
          <div className={`w-8 h-8 rounded-full border flex items-center justify-center mx-auto mb-2 ${
                      isLight ? "bg-slate-100 border-slate-200 text-slate-500" : "bg-dash-surface border-dash-border text-dash-text-muted"
                    }`}>
            <AlertCircle className="w-4 h-4" />
          </div>
          <p className={`font-semibold ${isLight ? "text-slate-900" : "text-dash-text-primary"}`}>
            No products found for &ldquo;{productSearchQuery}&rdquo;
          </p>
          <p className={`text-[11px] ${isLight ? "text-slate-500" : "text-dash-text-muted"}`}>
            Try searching with other keywords or brand names.
          </p>
        </div>
      ) : (
        <div className={`py-10 text-center text-xs space-y-2 ${isLight ? "text-slate-500" : "text-dash-text-muted"}`}>
          <Package className={`w-8 h-8 mx-auto opacity-40 ${isLight ? "text-slate-400" : "text-dash-text-muted"}`} />
          <p>
            Type a product keyword above to search through all live products in the Tekzo catalog.
          </p>
        </div>
      )}
    </div>
  );
}
