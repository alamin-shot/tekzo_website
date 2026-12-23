import { nodeOf, keyFrom } from "@/lib/render";
import type { useEmiModalContent } from "@/Components/ReuseableComponent/ProductDetails/EMI/EmiModalContent/hooks/useEmiModalContent";

interface InteractiveMobileSheetSectionProps {
  emiModalContent: ReturnType<typeof useEmiModalContent>;
  error: unknown;
}

export default function InteractiveMobileSheetSection({ emiModalContent, error }: InteractiveMobileSheetSectionProps) {
  const {
    setIsMobileDropdownOpen, search, setSearch, loading, filteredBanks, setSelectedBank,
    selectedBank,
  } = emiModalContent;

  return (
    <div className="fixed inset-0 bg-black/70 backdrop-blur-md z-50 flex items-end md:hidden">
      {/* Overlay mask click-out backdrop */}
      <div
        className="absolute inset-0"
        onClick={() => setIsMobileDropdownOpen(false)}
      />

      {/* Interactive panel */}
      <div className="bg-[#EFEFEF] w-full rounded-t-[1.75rem] relative z-10 p-4 pt-0 h-[80vh] flex flex-col pb-20">
        <div className="flex justify-center pt-2 pb-4">
          <div className="w-10 h-1 bg-gray-400 rounded-full opacity-80" />
        </div>
        {/* Header input container - Cleaned up without the down arrow */}
        <div className="relative mb-3">
          <input
            type="text"
            placeholder="Select a bank"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full bg-[#E5E7EB] text-gray-800 placeholder-gray-400 px-5 py-3.5 rounded-2xl focus:outline-none text-[15px]"
          />
        </div>
        {/* Mobile list scroll contents */}
        <div className="overflow-y-auto overflow-x-hidden pr-1 flex-1 pb-4 scrollbar-thin">
          <div className="space-y-1">
            {loading ? (
              // Skeleton Loader for Mobile Banks
              <>
                {[1, 2, 3, 4, 5].map((i) => (
                  <div
                    key={`skeleton-mobile-${i}`}
                    className="w-full px-5 py-4 rounded-xl bg-gray-200 animate-pulse"
                  />
                ))}
              </>
            ) : error ? (
              <div className="text-red-400 text-sm p-4 text-center">
                Error: {nodeOf(error)}
              </div>
            ) : filteredBanks.length === 0 ? (
              <div className="text-gray-400 text-sm p-8 text-center">
                No banks found
              </div>
            ) : (
              filteredBanks.map((bank) => (
                <button
                  key={keyFrom(bank)}
                  onClick={() => {
                    setSelectedBank(bank);
                    setIsMobileDropdownOpen(false);
                  }}
                  className={`w-full text-left px-5 py-4 text-[16px] rounded-xl transition-all duration-150 ${
                        selectedBank === bank
                          ? "bg-secondary text-white font-medium shadow-sm"
                          : "text-gray-700 border-b border-gray-200/40 last:border-0 active:bg-gray-300/50"
                      }`}
                >
                  {nodeOf(bank)}
                </button>
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
