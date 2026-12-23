"use client";

import Title2 from "../ReuseableComponent/Title2";
import type { CompareResultProps } from "@/types/props/checkout";
import { rec } from "@/lib/json";
import {
  buildGroupedSpecs
} from "@/Components/Compare/CompareResult/compareResult.helpers";
import { ProductCard } from "@/Components/Compare/CompareResult/ProductCard";
import ComparisonTablesList from "@/Components/Compare/CompareResult/ComparisonTablesList";

/* ─── main ────────────────────────────────────────────────────────────────── */

export default function CompareResult({ products = [], onRemove = () => {} }: CompareResultProps) {
  const productList = [products[0] || null, products[1] || null];
  const selectedCount = productList.filter(Boolean).length;
  const groupedSpecs = buildGroupedSpecs(productList[0], productList[1]);
  const hasSpecs = groupedSpecs.length > 0;

  const p1Name =
    rec(productList[0])?.product_name || rec(productList[0])?.name || "Product 1";
  const p2Name =
    rec(productList[1])?.product_name || rec(productList[1])?.name || "Product 2";

  return (
    <div className="lg:bg-dark min-h-screen my-rounded my-mt pb-6 lg:pb-10">
      <main id="compare-result" className="max-w-7xl mx-auto pt-6 md:pt-10 ">
        <Title2>Product Comparison</Title2>

        {/* placeholder */}
        {selectedCount < 2 && (
          <div className="mt-6 rounded-2xl border border-dashed border-gray-200 bg-gray-50 p-10 text-center text-gray-400 text-sm">
            {selectedCount === 0
              ? "Search and select two products to compare head-to-head."
              : "One product selected — search for the second product to start comparing."}
          </div>
        )}

        {/* product cards */}
        <div className="mt-6 grid grid-cols-2 gap-3 md:gap-5 ">
          {productList.map((product, index) => (
            <ProductCard
              key={index}
              product={product}
              index={index}
              onRemove={onRemove}
            />
          ))}
        </div>

        {/* comparison tables */}
        {selectedCount > 0 && (
          <ComparisonTablesList
            p1Name={p1Name}
            p2Name={p2Name}
            productList={productList}
            hasSpecs={hasSpecs}
            groupedSpecs={groupedSpecs}
            selectedCount={selectedCount}
          />
        )}
      </main>
    </div>
  );
}
