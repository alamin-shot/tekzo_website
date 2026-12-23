"use client";

import { motion, AnimatePresence } from "framer-motion";
import ProductSpecs from "./ProductSpecs";
import ProductReview from "./ProductReview";
import ProductDescription from "./ProductDescription";
import KeyFeatures from "@/Components/ReuseableComponent/ProductDetails/KeyFeatures";
import ProductVideo from "@/Components/ReuseableComponent/ProductDetails/ProductVideo";
import type { ProductDetailsProp } from "@/types/props/product";
import { nodeOf } from "@/lib/render";
import { useDynamicPills } from "@/Components/UsedDevice/UsedDeviceProductDetails/ProductDetails/DynamicPills/hooks/useDynamicPills";
import CategoryTekzoWarrantySection from "@/Components/UsedDevice/UsedDeviceProductDetails/ProductDetails/DynamicPills/CategoryTekzoWarrantySection";

export default function DynamicPills({ productDetails }: ProductDetailsProp) {
  const { pd, tabs, activeTab, setActiveTab } = useDynamicPills({ productDetails });

  return (
    <div className="w-full ">
      {/* Header Section */}
      <div className="bg-white lg:bg-[#e4ecea] pt-4 lg:p-10 lg:pb-1 rounded-b-[16px] lg:rounded-b-[40px] lg:mb-4">
        {nodeOf(pd?.videos && (
          <ProductVideo productDetails={productDetails}></ProductVideo>
        ))}
        <CategoryTekzoWarrantySection
          pd={pd}
          tabs={tabs}
          activeTab={activeTab}
          setActiveTab={setActiveTab}
        />
        {/* <div
          className="mb-10 hidden lg:block"
          dangerouslySetInnerHTML={{
            __html: pd?.short_description,
          }}
        ></div> */}
      </div>

      {/* Content Area with Animation */}
      <div className="relative ">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0.5 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.1, ease: "easeInOut" }}
          >
            {activeTab === "specifications" && (
              <ProductSpecs productSpecs={pd?.specifications} />
            )}
            {activeTab === "description" && (
              <ProductDescription productDetails={productDetails} />
            )}
            {activeTab === "reviews" && (
              <ProductReview slug={pd?.slug} />
            )}
            {activeTab === "keyFeatures" && (
              <KeyFeatures
                productDetails={productDetails}
                slug={pd?.slug}
              />
            )}
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
