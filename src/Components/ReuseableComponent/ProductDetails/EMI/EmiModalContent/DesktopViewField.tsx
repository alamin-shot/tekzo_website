import { nodeOf, keyFrom } from "@/lib/render";
import type { useEmiModalContent } from "@/Components/ReuseableComponent/ProductDetails/EMI/EmiModalContent/hooks/useEmiModalContent";

interface DesktopViewFieldProps {
  emiModalContent: ReturnType<typeof useEmiModalContent>;
  error: unknown;
}

export default function DesktopViewField({ emiModalContent, error }: DesktopViewFieldProps) {
  const {
    search, setSearch, loading, filteredBanks, setSelectedBank, selectedBank,
  } = emiModalContent;

  return (
    <div className="hidden md:flex flex-col bg-[#EFEFEF] rounded-2xl p-4 flex-1">
      {/* Search Bar Input Container */}
      <div className="shrink-0">
        <input
          type="text"
          placeholder="Search bank..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full px-4 py-2 mb-3 bg-white border border-gray-200 rounded-xl focus:outline-none focus:border-teal-600 text-sm text-gray-700"
        />
      </div>

      {/* FIXED CONTAINER: h-0 tells the browser to safely calculate absolute dimensions relative to the grid height */}
      <div className="flex-1 relative h-0 w-full">
        <div className="absolute inset-0 overflow-y-auto pr-1 scrollbar-thin">
          <div className="space-y-1">
            {loading ? (
              // Skeleton Loader for Banks
              <>
                {[1, 2, 3, 4, 5].map((i) => (
                  <div
                    key={`skeleton-${i}`}
                    className="w-full px-5 py-3.5 rounded-xl bg-gray-200 animate-pulse"
                  />
                ))}
              </>
            ) : error ? (
              <div className="text-red-400 text-sm p-4 text-center">
                Error: {nodeOf(error)}
              </div>
            ) : filteredBanks.length === 0 ? (
              <div className="text-gray-400 text-sm p-4 text-center">
                No banks found
              </div>
            ) : (
              filteredBanks.map((bank) => (
                <button
                  key={keyFrom(bank)}
                  onClick={() => setSelectedBank(bank)}
                  className={`w-full text-left px-5 py-3.5 rounded-xl text-sm transition-colors duration-150 ${
                          selectedBank === bank
                            ? "bg-secondary text-white font-medium shadow-sm"
                            : "text-gray-600 hover:bg-gray-200/50"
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
