"use client";
import type { SearchModalContentProps } from "@/types/search";

import SearchSidebar from "./SearchSidebar";
import SearchResults from "./SearchResults";
import FeaturedGrid from "./FeaturedGrid";
import { usePremiumModalContent } from "@/Components/SearchModal/ModalContent/hooks/usePremiumModalContent";

// Body of the search modal: sidebar on the left; search results (while
// typing) or featured products (before typing) on the right.
export default function PremiumModalContent({ searchQuery, searchResults, isLoading, searchError, setIsModalOpen }: SearchModalContentProps) {
  const { homeCat, loading, closeModal, featuredProducts } = usePremiumModalContent({ setIsModalOpen });

  return (
    <div className="flex flex-col lg:flex-row h-full min-h-0 gap-4 lg:gap-0 ">
      {/* SIDEBAR */}
      <SearchSidebar searchQuery={searchQuery} homeCat={homeCat} loading={loading} onSelect={closeModal} />

      {/* MAIN CONTENT */}
      <main className="flex-1 flex flex-col min-w-0 min-h-0 bg-transparent overflow-hidden">
        {searchQuery ? (
          <SearchResults
            searchQuery={searchQuery}
            searchResults={searchResults}
            isLoading={isLoading}
            searchError={searchError}
            onSelect={closeModal}
          />
        ) : (
          <FeaturedGrid products={featuredProducts} onSelect={closeModal} />
        )}
      </main>
    </div>
  );
}
