import { nodeOf } from "@/lib/render";
import ProductVideo from "@/Components/ReuseableComponent/ProductDetails/ProductVideo";
import OrderReassurance from "@/Components/ReuseableComponent/ProductDetails/OrderReassurance";
import WarrantyInfo from "@/Components/ReuseableComponent/ProductDetails/WarrantyInfo";
import { motion } from "framer-motion";
import Image from "next/image";
import type { useDynamicPills } from "@/Components/ReuseableComponent/ProductDetails/DynamicPills/hooks/useDynamicPills";

interface HeaderProps {
  dynamicPills: ReturnType<typeof useDynamicPills>;
  productDetails: unknown;
  supportPhone: unknown;
}

export default function Header({ dynamicPills, productDetails, supportPhone }: HeaderProps) {
  const {
    pd, tabs, activeTab, setActiveTab, handleWishlist, wishlistAdding, wishlistAdded,
  } = dynamicPills;

  return (
    <div className="lg:bg-[#e4ecea] lg:p-8 lg:pb-1 rounded-b-[16px] lg:rounded-b-[40px] mb-6 ">
      {nodeOf(pd?.videos && <ProductVideo productDetails={productDetails}></ProductVideo>)}
      <OrderReassurance supportPhone={supportPhone} />
      <div className="grid grid-cols-1 lg:grid-cols-3 mb-6 lg:mb-10">
        {/* Left: Product Info */}
        <WarrantyInfo productDetails={productDetails} supportPhone={supportPhone} />

        {/* Center: Tab Navigation */}
        <div
          id="product-reviews-section"
          className="relative flex justify-center gap-1 lg:gap-2 self-center order-3 lg:order-2 mt-4"
        >
          {tabs.map((tab) => {
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`bg-gray-100 p-1.5 relative px-3 2xl:px-5 py-2.5 text-sm lg:text-xs 2xl:text-base rounded-xl font-semibold cursor-pointer outline-none transition-colors duration-200 whitespace-nowrap
                    ${tab.id === "keyFeatures" && "hidden lg:block"}
                    ${isActive ? "text-white" : "text-gray-500 hover:text-gray-700"}`}
              >
                {/* The Ultra-Smooth Runner */}
                {isActive && (
                  <motion.div
                    layoutId="active-pill-shadow"
                    layout // This is the secret for smooth end-of-animation
                    className="absolute inset-0 bg-secondary rounded-xl z-0"
                    transition={{
                      type: "tween",
                      ease: [0.25, 1, 0, 1], // Custom cubic-bezier for a silky finish
                      duration: 0.3,
                    }}
                  />
                )}

                {/* Label - Keep relative and z-10 for sharp rendering */}
                <span className="relative z-10 block">{tab.label}</span>
              </button>
            );
          })}
        </div>

        {/* Right: Summary Rating */}
        <div className="hidden lg:flex order-2 lg:order-3  self-start lg:self-center lg:ml-auto gap-3">
          {/* Wishlist Button - Desktop */}
          <div
            onClick={handleWishlist}
            className="flex items-center justify-center gap-2 px-3 py-2 rounded-2xl bg-gradient-to-br from-[#efb71e] to-[#c9952c] text-white cursor-pointer select-none ml-2"
          >
            <div className={wishlistAdding ? "opacity-50" : ""}>
              <Image src="/product-details/wishlist.svg" alt="Wishlist" width={32} height={32} className={`w-8 2xl:w-10 aspect-square ${wishlistAdded ? "animate-pulse" : ""}`} />
            </div>
            <span className="text-sm font-semibold">{wishlistAdding ? "..." : wishlistAdded ? "Added!" : "Wishlist"}</span>
          </div>
          <div className="hidden lg:flex items-center gap-3 bg-indigo-50 px-4 py-2 rounded-2xl  whitespace-nowrap">
            <div className="text-indigo-600 inline-block">
              <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
                <path d="m9 12 2 2 4-4" />
              </svg>
            </div>
            <div className="flex items-baseline gap-1">
              <span className="text-lg font-bold text-gray-900">{nodeOf(pd?.avg_rating)}</span>
              <span className="text-xs font-medium text-indigo-400 font-sans">({nodeOf(pd?.total_review)} reviews)</span>
            </div>
          </div>
        </div>
      </div>
      {/* <div
        className="mb-10 hidden lg:block"
        dangerouslySetInnerHTML={{
          __html: productDetails?.short_description,
        }}
      ></div> */}
    </div>
  );
}
