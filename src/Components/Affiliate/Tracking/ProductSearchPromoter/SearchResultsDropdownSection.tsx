import { Loader2, AlertCircle } from "lucide-react";
import PromoterResultItem from "@/Components/Affiliate/Tracking/ProductSearchPromoter/PromoterResultItem";
import type { useProductSearchPromoter } from "@/Components/Affiliate/Tracking/ProductSearchPromoter/hooks/useProductSearchPromoter";

interface SearchResultsDropdownSectionProps {
  productSearchPromoter: ReturnType<typeof useProductSearchPromoter>;
}

export default function SearchResultsDropdownSection({ productSearchPromoter }: SearchResultsDropdownSectionProps) {
  const {
    isLight, isLoading, results, setIsOpen, getProductImage, handlePromoteProduct,
    hasSearched, query,
  } = productSearchPromoter;

  return (
    <div className={`absolute left-0 right-0 top-full mt-2 z-40 border rounded-3xl shadow-2xl overflow-hidden backdrop-blur-xl animate-in fade-in-50 duration-150 max-h-[420px] flex flex-col ${
            isLight ? "bg-white/95 border-slate-200 shadow-slate-200/60" : "bg-dash-card border-dash-border shadow-2xl"
          }`}>
      {/* Dropdown Header */}
      <div className={`px-4 py-2.5 border-b flex items-center justify-between text-[11px] ${
              isLight ? "bg-slate-50/80 border-slate-100 text-slate-500" : "bg-dash-surface/80 border-dash-border text-dash-text-muted"
            }`}>
        <span>
          {isLoading
            ? "Searching live store catalog..."
            : `Found ${results.length} matching product${results.length === 1 ? "" : "s"}`}
        </span>
        <button
          type="button"
          onClick={() => setIsOpen(false)}
          className={`transition cursor-pointer ${isLight ? "hover:text-slate-900" : "hover:text-dash-text-primary"}`}
        >
          Close
        </button>
      </div>

      {/* Dropdown List */}
      <div className={`overflow-y-auto divide-y p-2 space-y-1 no-scrollbar flex-1 ${
              isLight ? "divide-slate-100" : "divide-dash-border/50"
            }`}>
        {isLoading && results.length === 0 ? (
          <div className={`py-8 text-center text-xs flex items-center justify-center gap-2 ${
                  isLight ? "text-slate-500" : "text-dash-text-muted"
                }`}>
            <Loader2 className={`w-4 h-4 animate-spin ${isLight ? "text-sky-600" : "text-sky-400"}`} />
            <span>Searching authentic products...</span>
          </div>
        ) : results.length > 0 ? (
          results.map((product) => {
            const price =
              product.final_price ||
              product.regular_price ||
              product.price ||
              0;
            const regularPrice = product.regular_price;
            const hasDiscount =
              Number(product.discount_amount) > 0 ||
              (regularPrice && regularPrice > price);
            const imageUrl = getProductImage(product);
            const slug = product.slug || "";
            const productName =
              product.product_name || product.name || "Product";

            return (
              <PromoterResultItem
                key={product.id || slug}
                product={product}
                slug={slug}
                isLight={isLight}
                imageUrl={imageUrl}
                productName={productName}
                price={price}
                hasDiscount={hasDiscount}
                regularPrice={regularPrice}
                handlePromoteProduct={handlePromoteProduct}
              />
            );
          })
        ) : hasSearched ? (
          <div className={`py-8 text-center text-xs space-y-1 ${isLight ? "text-slate-500" : "text-dash-text-muted"}`}>
            <div className={`w-8 h-8 rounded-full border flex items-center justify-center mx-auto mb-2 ${
                    isLight ? "bg-slate-100 border-slate-200 text-slate-500" : "bg-dash-surface border-dash-border text-dash-text-muted"
                  }`}>
              <AlertCircle className="w-4 h-4" />
            </div>
            <p className={`font-semibold ${isLight ? "text-slate-900" : "text-dash-text-primary"}`}>
              No products found for &ldquo;{query}&rdquo;
            </p>
            <p className={`text-[11px] ${isLight ? "text-slate-500" : "text-dash-text-muted"}`}>
              Try searching with different brand names, models, or keywords.
            </p>
          </div>
        ) : null}
      </div>
    </div>
  );
}
