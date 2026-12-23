import Image from "next/image";
import { mediaSrc } from "@/lib/media";
import { rec } from "@/lib/json";
import { nodeOf } from "@/lib/render";
import { Search } from "lucide-react";
import type { useProductComparisonHero } from "@/Components/Comparison/ProductComparisonHero/hooks/useProductComparisonHero";

interface ProductSlotSyncingSectionProps {
  productComparisonHero: ReturnType<typeof useProductComparisonHero>;
}

export default function ProductSlotSyncingSection({ productComparisonHero }: ProductSlotSyncingSectionProps) {
  const {
    selectedProducts, detailsLoading, detailsError, openSearch, setSelectedProducts,
    setDetailsError,
  } = productComparisonHero;

  return (
    <div className="w-full bg-dark py-12 px-6 border border-gray-100 my-rounded shadow-[0_8px_30px_rgb(0,0,0,0.02)]">
      {/* Selection Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-10">
        {[1, 2].map((slot) => {
          const product = selectedProducts[slot - 1];
          const loading = detailsLoading[slot - 1];
          const error = detailsError[slot - 1];

          return (
            <button
              key={slot}
              type="button"
              onClick={() => openSearch(slot)}
              className="group relative w-full text-left bg-[#fcfcfc] hover:bg-white border border-transparent hover:border-orange-500/30 rounded-3xl p-6 transition-all duration-300 shadow-none hover:shadow-xl hover:shadow-orange-500/5 focus:outline-none"
            >
              {/* Main Layout Grid (No Flex) */}
              <div className="grid grid-cols-[auto_1fr] gap-5 items-center">
                {/* Image Box */}
                <div className="h-16 w-16 bg-white rounded-2xl border border-gray-100 overflow-hidden relative shadow-sm">
                  <Image
                    src={mediaSrc(rec(product)?.product_image || "/placeholder.jpg")}
                    alt="product"
                    fill
                    sizes="(max-width: 768px) 50vw, 25vw"
                    className="object-contain p-2 group-hover:scale-105 transition-transform duration-500"
                  />
                </div>

                {/* Info Section */}
                <div className="min-w-0">
                  <p className="text-[10px] font-extrabold uppercase tracking-[0.2em] text-primary mb-1">Product Slot {slot}</p>
                  <h4 className="text-base font-bold text-slate-800 truncate">{nodeOf(rec(product)?.product_name || rec(product)?.name || `Search and Add Product`)}</h4>

                  {/* Conditional Status Messages */}
                  {loading && <span className="block mt-1 text-[11px] font-medium text-slate-400">Syncing data...</span>}
                  {nodeOf(error && <span className="block mt-1 text-[11px] font-medium text-red-500">{nodeOf(error)}</span>)}
                </div>
              </div>

              {/* Minimal Search Indicator */}
              <div className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity">
                <Search className="w-4 h-4 text-primary" />
              </div>
            </button>
          );
        })}
      </div>

      {/* Action Buttons Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 max-w-lg mx-auto">
        <button
          type="button"
          onClick={() => document.getElementById("compare-result")?.scrollIntoView({ behavior: "smooth" })}
          disabled={selectedProducts.filter(Boolean).length < 2}
          className="bg-slate-900 hover:bg-orange-700 disabled:bg-gray-100 disabled:text-gray-400 text-white text-sm font-bold py-4 rounded-2xl transition-all active:scale-[0.97]"
        >
          Compare Now
        </button>

        <button
          type="button"
          onClick={() => {
            setSelectedProducts([null, null]);
            setDetailsError([null, null]);
            try {
              localStorage.setItem("compareProducts", JSON.stringify([null, null]));
            } catch (err) {
              console.error("Failed to clear compare products from localStorage:", err);
            }
          }}
          className="bg-white border border-gray-200 text-slate-600 text-sm font-bold py-4 rounded-2xl transition-all hover:bg-gray-50 active:scale-[0.97]"
        >
          Reset
        </button>
      </div>
    </div>
  );
}
