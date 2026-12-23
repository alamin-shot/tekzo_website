import { AnimatePresence, motion } from "framer-motion";
import { IoCloseOutline } from "react-icons/io5";
import { Search } from "lucide-react";
import { nodeOf } from "@/lib/render";
import ResultsAreaList from "@/Components/Comparison/ProductComparisonHero/ResultsAreaList";
import type { useProductComparisonHero } from "@/Components/Comparison/ProductComparisonHero/hooks/useProductComparisonHero";

interface SearchModalProps {
  productComparisonHero: ReturnType<typeof useProductComparisonHero>;
  searchError: unknown;
}

export default function SearchModal({ productComparisonHero, searchError }: SearchModalProps) {
  const {
    isModalOpen, closeSearch, modalRef, activeSlot, inputRef, searchQuery, setSearchQuery,
    clearBtnRef, setSearchError, detailsLoading,
  } = productComparisonHero;

  return (
    <AnimatePresence>
      {isModalOpen && (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 z-50 bg-black/50 backdrop-blur-sm" onClick={() => closeSearch()}>
          <div className="relative mx-auto mt-16 max-w-4xl px-4 sm:px-6" onClick={(e) => e.stopPropagation()}>
            <div ref={modalRef} className="bg-white rounded-3xl shadow-2xl overflow-hidden border border-gray-200">
              <div className="p-4 md:p-6">
                {/* header */}
                <div className="flex items-center justify-between gap-3 mb-4">
                  <div className="flex-1">
                    <p className="text-xs uppercase tracking-widest text-gray-400 mb-0.5">Search Products</p>
                    <h2 className="text-lg font-semibold text-gray-900">Choose product {activeSlot}</h2>
                  </div>
                  <button onClick={closeSearch} className="rounded-full p-2 text-gray-400 hover:text-gray-900 transition">
                    <IoCloseOutline size={22} />
                  </button>
                </div>

                {/* search input */}
                <div className="relative">
                  <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 w-4 h-4" />
                  <input
                    ref={inputRef}
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Search products by name..."
                    autoFocus
                    className="w-full rounded-full bg-dark border border-gray-200 bg-gray-50 py-3.5 pl-11 pr-10 text-sm text-gray-900 focus:border-secondary focus:outline-none focus:ring-2 focus:ring-secondary/20 transition-all"
                  />
                  {searchQuery && (
                    <button
                      ref={clearBtnRef}
                      onClick={(e) => {
                        e.stopPropagation();
                        setSearchQuery("");
                        setSearchError(null);
                        inputRef.current?.focus();
                      }}
                      className="absolute right-3 top-1/2 -translate-y-1/2 p-1 text-gray-400 hover:text-red-500 transition-colors"
                    >
                      <IoCloseOutline size={18} />
                    </button>
                  )}
                </div>

                {/* details loading banner */}
                {detailsLoading.some(Boolean) && <div className="mt-3 rounded-2xl border border-gray-200 bg-gray-50 px-4 py-3 text-sm text-gray-600">Loading selected product details...</div>}

                {/* search error banner */}
                {nodeOf(searchError && (
                  <div className="mt-3 rounded-2xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-600 flex items-center gap-2">
                    <IoCloseOutline size={16} className="shrink-0" />
                    {nodeOf(searchError)}
                  </div>
                ))}

                {/* results area */}
                <ResultsAreaList productComparisonHero={productComparisonHero} />
              </div>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
