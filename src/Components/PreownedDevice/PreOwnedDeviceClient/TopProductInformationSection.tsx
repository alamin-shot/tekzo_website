import Breadcrumbs from "@/Components/ReuseableComponent/Breadcrumbs";
import Image from "next/image";
import { mediaSrc } from "@/helpers/media";
import { str } from "@/lib/render";
import ProductInfo from "@/Components/PreownedDevice/PreOwnedDeviceClient/ProductInfo";
import ActionInfoCardsSection from "@/Components/PreownedDevice/PreOwnedDeviceClient/ActionInfoCardsSection";
import type { usePreOwnedDevice } from "@/hooks/PreownedDevice/PreOwnedDeviceClient/usePreOwnedDevice";
import type { UsedModelStock } from "@/types/components/PreownedDevice/usedModel.types";

interface TopProductInformationSectionProps {
  preOwnedDevice: ReturnType<typeof usePreOwnedDevice>;
  stock: UsedModelStock;
}

export default function TopProductInformationSection({ preOwnedDevice, stock }: TopProductInformationSectionProps) {
  const {
    product, keyFeatures, setShowConditionModal, setShowSpecsModal, setShowPerksModal,
    setShowFAQModal, setShowDeliveryModal,
  } = preOwnedDevice;

  return (
    <div className="z-30">
      <Breadcrumbs />
      <div className="">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:items-stretch items-start">
          {/* Product Image & Info - Combined in Single Box */}
          <div className="lg:col-span-8 flex">
            <div className="bg-gradient-to-br from-gray-50 to-gray-100/50 rounded-2xl p-4 border-2 border-gray-200 shadow-inner flex-1">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
                {/* Product Image */}
                <div className="lg:col-span-4">
                  <div className="relative bg-white rounded-xl aspect-3/4 lg:aspect-6/7 overflow-hidden group shadow-md border border-gray-200">
                    <Image
                      src={mediaSrc(product?.product_image || "/placeholder.jpg")}
                      alt={str(product?.product_name || "Product") ?? ""}
                      fill
                      sizes="(max-width: 1024px) 100vw, 30vw"
                      className="object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                  </div>
                </div>

                {/* Product Info */}
                <ProductInfo
                  product={product}
                  stock={stock}
                  keyFeatures={keyFeatures}
                  setShowConditionModal={setShowConditionModal}
                />
              </div>
            </div>
          </div>

          {/* Action & Info Cards - Right Column */}
          <ActionInfoCardsSection
            setShowSpecsModal={setShowSpecsModal}
            setShowPerksModal={setShowPerksModal}
            setShowFAQModal={setShowFAQModal}
            setShowDeliveryModal={setShowDeliveryModal}
          />
        </div>
      </div>
    </div>
  );
}
