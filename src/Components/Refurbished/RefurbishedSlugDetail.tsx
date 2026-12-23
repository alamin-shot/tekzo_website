"use client";

import NoProductFound from "@/Components/ReuseableComponent/NoProductFound";
import type { RefurbishedSlugDetailProps } from "@/types/props/product";
import { useRefurbishedSlugDetail } from "@/Components/Refurbished/RefurbishedSlugDetail/hooks/useRefurbishedSlugDetail";
import TrustHighlightsStripSection from "@/Components/Refurbished/RefurbishedSlugDetail/TrustHighlightsStripSection";
import ProductGrid from "@/Components/Refurbished/RefurbishedSlugDetail/ProductGrid";
import MobileFilterControlsFields from "@/Components/Refurbished/RefurbishedSlugDetail/MobileFilterControlsFields";
import Header from "@/Components/Refurbished/RefurbishedSlugDetail/Header";
import FilterToolbarStripFields from "@/Components/Refurbished/RefurbishedSlugDetail/FilterToolbarStripFields";

export default function RefurbishedSlugDetail({
  slug,
  title,
  logo,
  tagline,
  products = [],
  pagination,
  currentPage = 1,
  subCategories = [],
  brands = [],
  activeBrand = "",
}: RefurbishedSlugDetailProps) {
  const refurbishedSlugDetail = useRefurbishedSlugDetail({ activeBrand, products });
  const { handleBrandTabClick, filteredProducts } = refurbishedSlugDetail;

  return (
    <>
      {/* Header Section */}
      <Header
        logo={logo}
        title={title}
        tagline={tagline}
        brands={brands}
        handleBrandTabClick={handleBrandTabClick}
        activeBrand={activeBrand}
      />

      {/* Trust Highlights Strip */}
      <TrustHighlightsStripSection title={title} />

      {/* Filter Toolbar Strip */}
      <FilterToolbarStripFields refurbishedSlugDetail={refurbishedSlugDetail} />

      {/* Mobile Filter Controls */}
      <MobileFilterControlsFields refurbishedSlugDetail={refurbishedSlugDetail} />

      {/* Product Grid - Using standard CardMain in grid-cols-2 lg:grid-cols-4 */}
      {filteredProducts.length > 0 ? (
        <ProductGrid
          filteredProducts={filteredProducts}
          pagination={pagination}
          currentPage={currentPage}
        />
      ) : (
        <NoProductFound />
      )}
    </>
  );
}
