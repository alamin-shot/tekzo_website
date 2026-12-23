"use client";
import Banner from "../Banner";
import DynamicPills from "@/Components/ReuseableComponent/ProductDetails/DynamicPills";
import RelatedProducts from "./RelatedProducts";
import StickyBottomBar from "./StickyBottomBar";
import NoProductFound from "@/Components/ReuseableComponent/NoProductFound";
import type { ProductDetailsProps } from "@/types/props/product";
import { rec } from "@/lib/json";
import { ProductTopNav } from "@/Components/ReuseableComponent/ProductDetails/sections/ProductTopNav";
import { useProductDetails } from "@/Components/ReuseableComponent/ProductDetails/hooks/useProductDetails";
import ProductOverview from "@/Components/ReuseableComponent/ProductDetails/sections/ProductOverview";

const MobileProductTopNav = ProductTopNav;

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
        <DynamicPills productDetails={productDetails} reviewsData={reviewsData} supportPhone={supportPhone} activeTab={activePillTab} setActiveTab={setActivePillTab} />
      </div>

      {/* Server-rendered slot (e.g. Quick Answers) shown above Related Products */}
      {afterDetails}

      <RelatedProducts relatedProductsData={relatedProductsData} />
      <div className="h-20 lg:h-24 w-full" />
      <StickyBottomBar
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
      />
    </div>
  );
}
