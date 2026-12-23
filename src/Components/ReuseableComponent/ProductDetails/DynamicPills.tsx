"use client";

import dynamic from "next/dynamic";
import { motion, AnimatePresence } from "framer-motion";
import ProductSpecs from "./ProductSpecs";
import type { DynamicPillsProps } from "@/types/props/product";
import { TabSkeleton } from "@/Components/ReuseableComponent/ProductDetails/DynamicPills/TabSkeleton";
import { useDynamicPills } from "@/Components/ReuseableComponent/ProductDetails/DynamicPills/hooks/useDynamicPills";
import Header from "@/Components/ReuseableComponent/ProductDetails/DynamicPills/Header";

// "specifications" is the only tab active by default, so the other three
// only need their JS once the user actually clicks that tab — code-split
// instead of shipping all four tabs' code in the initial product-page bundle.
const ProductReview = dynamic(() => import("./ProductReview"), {
  loading: TabSkeleton,
});
const ProductDescription = dynamic(() => import("./ProductDescription"), {
  loading: TabSkeleton,
});
const KeyFeatures = dynamic(() => import("./KeyFeatures"), {
  loading: TabSkeleton,
});

export default function DynamicPills({
  productDetails,
  reviewsData,
  supportPhone,
  activeTab: externalActiveTab,
  setActiveTab: setExternalActiveTab,
}: DynamicPillsProps) {
  const dynamicPills = useDynamicPills({ productDetails, externalActiveTab, setExternalActiveTab });
  const { pd, activeTab, setActiveTab } = dynamicPills;

  return (
    <div className="w-full">
      {/* Header Section */}
      <Header
        dynamicPills={dynamicPills}
        productDetails={productDetails}
        supportPhone={supportPhone}
      />
      {/* Content Area with Animation */}
      <div className="relative ">
        <AnimatePresence mode="wait">
          <motion.div key={activeTab} initial={{ opacity: 0.5 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.1, ease: "easeInOut" }}>
            {activeTab === "specifications" && <ProductSpecs productSpecs={pd?.specifications} />}
            {activeTab === "description" && <ProductDescription productDetails={productDetails} />}
            {activeTab === "reviews" && <ProductReview slug={pd?.slug} initialData={reviewsData} />}
            {activeTab === "keyFeatures" && <KeyFeatures productDetails={productDetails} slug={pd?.slug} />}
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
