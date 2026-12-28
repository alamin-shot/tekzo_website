"use client";
import { memo } from "react";
import Banner from "../Banner";
import SplitStart from "@/Components/ReuseableComponent/SplitStart";
import DynamicPillsBase from "@/Components/ReuseableComponent/ProductDetails/DynamicPills";
import RelatedProductsBase from "./RelatedProducts";
import StickyBottomBar from "./StickyBottomBar";
import NoProductFound from "@/Components/ReuseableComponent/NoProductFound";
import Notice from "@/Components/Showcase/Notice";
import type { ProductDetailsProps } from "@/types/props/product";
import { rec } from "@/lib/json";
import { ProductTopNav as ProductTopNavBase } from "@/Components/ReuseableComponent/ProductDetails/sections/ProductTopNav";
import { useProductDetails } from "@/hooks/ReuseableComponent/ProductDetails/useProductDetails";
import ProductOverview from "@/Components/ReuseableComponent/ProductDetails/sections/ProductOverview";

// These don't depend on the quantity or the "Adding…" state, so a tap on those buttons skips them.
const ProductTopNav = memo(ProductTopNavBase);
const DynamicPills = memo(DynamicPillsBase);
const RelatedProducts = memo(RelatedProductsBase);

export default function ProductDetails({ productDetails, relatedProductsData, reviewsData, supportPhone, companySetting, policies = [], afterDetails }: ProductDetailsProps) {
  const productDetailsState = useProductDetails({ productDetails, companySetting, policies });
  const {
    activeCompanySetting, activePolicies, pd, selectedVariant, quantity, selectedTekzoCare,
    setSelectedGiftId, isStockOut, handleBuyNow, buyingNow, handleAddToCart, addingToCart,
    isAdded, activePillTab, setActivePillTab, handleIncrement, handleDecrement,
    selectedGiftId,
  } = productDetailsState;

  if (!productDetails) {
    return (
      <>
        <title>No Products Found - Tekzo</title>
        <ProductTopNav companySetting={activeCompanySetting} policies={activePolicies} />
        <Banner image={"/all-product-banner.webp"} title={"not found"} hideImageOnMobile={true} />
        <NoProductFound></NoProductFound>
      </>
    );
  }

  // if (!selectedVariant) {
  //   return <Loader />;
  // }

  return (
    <div className="">
      <ProductTopNav companySetting={activeCompanySetting} policies={activePolicies} />
      {/* <div className="lg:hidden"> 
      <SearchBar />
      </div> */}
      <div className="hidden lg:block">
      <Banner image={rec(pd?.brand)?.shop_banner || "/all-product-banner.webp"} title={rec(pd?.brand)?.name} logo={rec(pd?.brand)?.primary_logo} hideImageOnMobile={true} />
      </div>

      <ProductOverview
        productDetailsState={productDetailsState}
        productDetails={productDetails}
        supportPhone={supportPhone}
      />
      <div className="">
        <SplitStart><DynamicPills productDetails={productDetails} reviewsData={reviewsData} supportPhone={supportPhone} activeTab={activePillTab} setActiveTab={setActivePillTab} /></SplitStart>
      </div>

      {/* Server-rendered slot (e.g. Quick Answers) shown above Related Products */}
      <SplitStart>{afterDetails}</SplitStart>

      <SplitStart><RelatedProducts relatedProductsData={relatedProductsData} /></SplitStart>
      <div className="h-20 lg:h-24 w-full" />
      <SplitStart><StickyBottomBar
        productDetails={productDetails}
        companySetting={activeCompanySetting}
        selectedVariant={selectedVariant}
        quantity={quantity}
        onIncrement={handleIncrement}
        onDecrement={handleDecrement}
        onAddToCart={handleAddToCart}
        onBuyNow={handleBuyNow}
        addingToCart={addingToCart}
        isAdded={isAdded}
        buyingNow={buyingNow}
        selectedTekzoCare={selectedTekzoCare}
        selectedGiftId={selectedGiftId}
        onGiftSelect={setSelectedGiftId}
      /></SplitStart>
      <Notice />
    </div>
  );
}
