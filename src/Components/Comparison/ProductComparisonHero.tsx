"use client";

import Banner from "@/Components/ReuseableComponent/Banner";
import Breadcrumbs from "@/Components/ReuseableComponent/Breadcrumbs";
import Title2 from "@/Components/ReuseableComponent/Title2";
import CompareResult from "@/Components/Compare/CompareResult";
import type { ProductComparisonHeroProps } from "@/types/props/checkout";
import { rec } from "@/lib/json";
import { useProductComparisonHero } from "@/Components/Comparison/ProductComparisonHero/hooks/useProductComparisonHero";
import ProductSlotSyncingSection from "@/Components/Comparison/ProductComparisonHero/ProductSlotSyncingSection";
import SearchModal from "@/Components/Comparison/ProductComparisonHero/SearchModal";

const ProductComparisonHero = ({ seoData }: ProductComparisonHeroProps) => {
  const productComparisonHero = useProductComparisonHero();
  const { selectedProducts, setSelectedProducts, setDetailsError, searchError } = productComparisonHero;

  return (
    <div className="">
      <Banner h1="Compare Products" image={rec(seoData)?.banner || "/all-product-banner.webp"} title={"compare"} />
      <div className="">
        <Breadcrumbs />
        <section className="flex flex-col items-center w-full mt-6 lg:mt-10">
          <div className="max-w-3xl text-center mb-10">
            <Title2>Compare and Choose the Best Products</Title2>
            <p className="text-xs md:text-sm text-gray-500 leading-relaxed px-6">Search products by name and compare them head-to-head with full specs, pricing, and availability.</p>
          </div>

          <ProductSlotSyncingSection productComparisonHero={productComparisonHero} />
        </section>

        <CompareResult
          products={selectedProducts}
          onRemove={(index: number) => {
            setSelectedProducts((prev) => {
              const next = [...prev];
              next[index] = null;
              // Save to localStorage
              try {
                localStorage.setItem("compareProducts", JSON.stringify(next));
              } catch (err) {
                console.error("Failed to save compare products to localStorage:", err);
              }
              return next;
            });
            setDetailsError((prev) => {
              const next = [...prev];
              next[index] = null;
              return next;
            });
          }}
        />
      </div>

      {/* ── Search Modal ── */}
      <SearchModal
        productComparisonHero={productComparisonHero}
        searchError={searchError}
      />
    </div>
  );
};

export default ProductComparisonHero;
