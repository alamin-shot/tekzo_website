import Breadcrumbs from "@/Components/ReuseableComponent/ProductDetails/ProductBreadcrumbs";
import ShareDetails from "@/Components/UsedDevice/UsedDeviceProductDetails/ProductDetails/ShareDetails";
import LeftSideSection from "@/Components/UsedDevice/UsedDeviceProductDetails/ProductDetails/LeftSideSection";
import ClickZoomSection from "@/Components/UsedDevice/UsedDeviceProductDetails/ProductDetails/ClickZoomSection";
import { lengthStrict, mapList, rec } from "@/lib/json";
import RightSideSection from "@/Components/UsedDevice/UsedDeviceProductDetails/ProductDetails/RightSideSection";
import UsedDetailsFooterProductDetailsProductDetails from "@/Components/UsedDevice/UsedDeviceProductDetails/ProductDetails/UsedDetailsFooterProductDetailsProductDetails";
import UsedRelatedProducts from "@/Components/UsedDevice/UsedDeviceProductDetails/UsedRelatedProducts";
import type { BrandGenericStatusSectionProps } from "@/types/components/UsedDevice/UsedDeviceProductDetails/ProductDetails/BrandGenericStatusSection/brandGenericStatusSection.types";

export default function BrandGenericStatusSection({
  productDetailsState,
  productDetails,
  selectedVariant,
  supportPhone,
  afterDetails,
  relatedProducts,
}: BrandGenericStatusSectionProps) {
  const { quantity, getImagesArray, activeIndex } = productDetailsState;

  return (
    <div className="my-rounded-t mt-3 lg:mt-5 ">
      <div className="my-rounded lg:pb-0">
        <div className="bg-dark my-rounded-t p-4 lg:p-8  flex justify-between">
          <Breadcrumbs product={productDetails} from={"productDetails"} />
          <div className="hidden lg:block w-[44%] 2xl:w-[44.5%]">
            <ShareDetails selectedVariant={selectedVariant} quantity={quantity} supportPhone={supportPhone} />
          </div>
        </div>
        <div className="bg-[#e4ecea] my-rounded-b  pb-5 lg:pb-0 overflow-hidden grid grid-cols-1 lg:grid-cols-3  ">
          {/* LEFT SIDE: Product Info */}
          <LeftSideSection
            productDetailsState={productDetailsState}
            productDetails={productDetails}
            selectedVariant={selectedVariant}
          />

          {/* MIDDLE: PHOTO SLIDER bg-dark */}
          <div className="relative bg-dark order-1 lg:order-2">
            <div className="  max-w-[480px] lg:max-w-[380px] 2xl:max-w-[480px] m-auto px-4 lg:px-0 pb-6 flex flex-col items-center justify-center  gap-4">
              <ClickZoomSection
                productDetailsState={productDetailsState}
                productDetails={productDetails}
              />

              {/* Custom Pagination Outside Image */}
              {(() => {
                const imagesArray =
                  getImagesArray();

                return Number(lengthStrict(imagesArray)) > 1 ? (
                  <div className="flex justify-center items-center gap-1 w-full px-4">
                    {mapList(imagesArray, (_, index) => (
                      <div
                        key={index}
                        className={`h-1.5 rounded-sm transition-all cursor-pointer ${index === activeIndex ? "bg-primary w-12" : "bg-gray-300 w-4"}`}
                        onClick={() => {
                          const swiperInstance = rec(document.querySelector(".swiper"))?.swiper;
                          if (swiperInstance) {
                            const slideTo = rec(swiperInstance)?.slideTo;
                            if (typeof slideTo !== "function") throw new TypeError("swiperInstance.slideTo is not a function");
                            Reflect.apply(slideTo, swiperInstance, [index]);
                          }
                        }}
                      />
                    ))}
                  </div>
                ) : null;
              })()}
            </div>
          </div>

          {/* RIGHT SIDE: VARIANTS */}
          <RightSideSection
            productDetailsState={productDetailsState}
            selectedVariant={selectedVariant}
            supportPhone={supportPhone}
            productDetails={productDetails}
          />
        </div>

        {/* <DynamicPills productDetails={productDetails} /> */}
        {/* <UsedDetailsFooter
          productDetails={productDetails}
        ></UsedDetailsFooter> */}
        <UsedDetailsFooterProductDetailsProductDetails
          productDetailsState={productDetailsState}
          productDetails={productDetails}
        />
      </div>
      {/* Server-rendered slot (e.g. Quick Answers) shown above related products */}
      {afterDetails}
      {/* related product section */}
      <UsedRelatedProducts relatedProducts={relatedProducts} />
    </div>
  );
}
