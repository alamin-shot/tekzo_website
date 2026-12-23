import ProductAddedSuccessSection from "@/Components/Affiliate/Tabs/DangerZoneTab/ProductAddedSuccessSection";
import { Search, Loader2, X } from "lucide-react";
import SearchResultsList from "@/Components/Affiliate/Tabs/DangerZoneTab/SearchResultsList";
import type { AffiliatePromotedProduct } from "@/types/affiliate";
import type { useDangerZoneTab } from "@/Components/Affiliate/Tabs/DangerZoneTab/hooks/useDangerZoneTab";

interface ModalBodyProps {
  dangerZoneTab: ReturnType<typeof useDangerZoneTab>;
  justAddedProduct: AffiliatePromotedProduct | null;
}

export default function ModalBody({ dangerZoneTab, justAddedProduct }: ModalBodyProps) {
  const {
    isLight, copyToClipboard, setCopiedModalLink, copiedModalLink, productSearchInputRef,
    productSearchQuery, setProductSearchQuery, isSearchingProduct,
  } = dangerZoneTab;

  return (
    <div className="p-6 space-y-4 overflow-y-auto flex-1">
      {/* Product Added Success Confirmation banner */}
      {justAddedProduct && (
        <ProductAddedSuccessSection
          isLight={isLight}
          justAddedProduct={justAddedProduct}
          copyToClipboard={copyToClipboard}
          setCopiedModalLink={setCopiedModalLink}
          copiedModalLink={copiedModalLink}
        />
      )}

      {/* Search Bar Input */}
      <div className="relative">
        <Search className={`w-4 h-4 absolute left-4 top-1/2 -translate-y-1/2 ${
                  isLight ? "text-slate-400" : "text-dash-text-muted"
                }`} />
        <input
          ref={productSearchInputRef}
          type="text"
          value={productSearchQuery}
          onChange={(e) => setProductSearchQuery(e.target.value)}
          placeholder="Type product name or brand (e.g., Sony, Keychron, Anker, DJI)..."
          className={`w-full rounded-2xl pl-11 pr-10 py-3 text-sm border focus:outline-none transition ${
                    isLight
                      ? "bg-slate-50 border-slate-200 text-slate-900 placeholder:text-slate-400 focus:bg-white focus:border-sky-500 focus:ring-2 focus:ring-sky-500/20"
                      : "bg-dash-surface border-dash-border focus:border-sky-500 text-dash-text-primary placeholder:text-dash-text-muted shadow-inner"
                  }`}
        />
        {isSearchingProduct ? (
          <div className="absolute right-3.5 top-1/2 -translate-y-1/2">
            <Loader2 className="w-4 h-4 text-sky-400 animate-spin" />
          </div>
        ) : productSearchQuery ? (
          <button
            onClick={() => setProductSearchQuery("")}
            className={`absolute right-3.5 top-1/2 -translate-y-1/2 transition ${
                      isLight ? "text-slate-400 hover:text-slate-700" : "text-dash-text-muted hover:text-dash-text-primary"
                    }`}
          >
            <X className="w-4 h-4" />
          </button>
        ) : null}
      </div>

      {/* Search Results List */}
      <SearchResultsList dangerZoneTab={dangerZoneTab} />
    </div>
  );
}
