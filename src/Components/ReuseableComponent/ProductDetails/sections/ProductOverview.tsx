import Breadcrumbs from "@/Components/ReuseableComponent/ProductDetails/ProductBreadcrumbs";
import ProductInfoPanel from "@/Components/ReuseableComponent/ProductDetails/sections/ProductInfoPanel";
import ProductGalleryPanel from "@/Components/ReuseableComponent/ProductDetails/sections/ProductGalleryPanel";
import ProductOptionsPanel from "@/Components/ReuseableComponent/ProductDetails/sections/ProductOptionsPanel";
import type { useProductDetails } from "@/Components/ReuseableComponent/ProductDetails/hooks/useProductDetails";

interface ProductOverviewProps {
  productDetailsState: ReturnType<typeof useProductDetails>;
  productDetails: {};
  supportPhone: unknown;
}

export default function ProductOverview({ productDetailsState, productDetails, supportPhone }: ProductOverviewProps) {
  const { launchDate } = productDetailsState;

  return (
    <div className="my-rounded-t   lg:bg-[#e4ecea] mt-3 lg:mt-5">
      <div className="my-rounded  bg-[#e4ecea] lg:bg-dark pb-4 lg:pb-0">
        <div className="bg-dark my-rounded-t p-4 lg:p-8">
          <Breadcrumbs product={productDetails} from={"productDetails"} />
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-3 lg:pb-5">
          {/* LEFT SIDE: Product Info */}
          <ProductInfoPanel
            productDetailsState={productDetailsState}
            launchDate={launchDate}
            productDetails={productDetails}
            supportPhone={supportPhone}
          />

          {/* PHOTO GALLERY FOR MOBILE*/}
          <ProductGalleryPanel
            productDetailsState={productDetailsState}
            productDetails={productDetails}
          />

          {/* RIGHT SIDE: VARIANTS */}
          <ProductOptionsPanel
            productDetailsState={productDetailsState}
            productDetails={productDetails}
            supportPhone={supportPhone}
          />
        </div>
      </div>
    </div>
  );
}
