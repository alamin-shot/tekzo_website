"use client";

import NoProductFound from "@/Components/ReuseableComponent/NoProductFound";
import Banner from "@/Components/ReuseableComponent/Banner";
import ImageModal from "@/Components/PreownedDevice/ImageModal";
import Notice from "@/Components/Showcase/Notice";
import type { UsedProductDetailsProps } from "@/types/props/product";
import { mapList, rec } from "@/lib/json";
import { str } from "@/lib/render";
import { MEDIA_URL_PREFIXES } from "@/data/imageHosts.data";
import {
  includesOpt
} from "@/helpers/UsedDevice/UsedDeviceProductDetails/ProductDetails/productDetails.helpers";
import { useProductDetails } from "@/hooks/UsedDevice/UsedDeviceProductDetails/ProductDetails/useProductDetails";
import BrandGenericStatusSection from "@/Components/UsedDevice/UsedDeviceProductDetails/ProductDetails/BrandGenericStatusSection";

export default function ProductDetails({ productDetails, supportPhone, relatedProducts, afterDetails }: UsedProductDetailsProps) {
  const productDetailsState = useProductDetails({ productDetails });
  const {
    selectedVariant, pd, setIsImageModalOpen, getImagesArray, activeIndex,
    isImageModalOpen,
  } = productDetailsState;

  if (!productDetails) {
    return (
      <>
        <title>No Products Found - Tekzo</title>
        <Banner image={"/all-product-banner.webp"} title={"not found"} />
        <NoProductFound />
      </>
    );
  }

  if (!selectedVariant) {
    // productDetails resolved but has no purchasable variant at all —
    // not a loading state, so show the same not-found UI rather than a spinner
    return (
      <>
        <title>No Products Found - Tekzo</title>
        <Banner image={"/all-product-banner.webp"} title={"not found"} />
        <NoProductFound />
      </>
    );
  }

  const availability = true;
  return (
    <div className="">
      <Banner image={rec(pd?.brand)?.shop_banner} title={rec(pd?.brand)?.name} logo={rec(pd?.brand)?.primary_logo} />
      <BrandGenericStatusSection
        productDetailsState={productDetailsState}
        productDetails={productDetails}
        selectedVariant={selectedVariant}
        supportPhone={supportPhone}
        afterDetails={afterDetails}
        relatedProducts={relatedProducts}
      />
      <Notice />
      {/* <ProductVideo></ProductVideo> */}
      {/* Image Modal */}
      <ImageModal
        isOpen={isImageModalOpen}
        onClose={() => setIsImageModalOpen(false)}
        images={(() => {
          const imagesArray = getImagesArray();

          return mapList(imagesArray, (img) => ({
            image: MEDIA_URL_PREFIXES.some((prefix) => includesOpt(rec(img)?.image_path, prefix)) ? str(rec(img)?.image_path) ?? "" : "/placeholder.jpg",
          }));
        })()}
        initialIndex={activeIndex}
        productTitle={pd?.product_name}
      />
    </div>
  );
}
