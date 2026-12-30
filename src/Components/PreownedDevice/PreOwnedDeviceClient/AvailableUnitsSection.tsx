import type { ReactNode } from "react";
import Banner from "@/Components/ReuseableComponent/Banner";
import { rec } from "@/lib/json";
import TopProductInformationSection from "@/Components/PreownedDevice/PreOwnedDeviceClient/TopProductInformationSection";
import MainContent from "@/Components/PreownedDevice/PreOwnedDeviceClient/MainContent";
import CommonModal from "@/Components/PreownedDevice/CommonModal";
import TechnicalSpecsContent from "@/Components/PreownedDevice/ModalContents/TechnicalSpecsContent";
import PerksContent from "@/Components/PreownedDevice/ModalContents/PerksContent";
import FAQModal from "@/Components/PreownedDevice/PreOwnedDeviceClient/FAQModal";
import DeliveryInformationModal from "@/Components/PreownedDevice/PreOwnedDeviceClient/DeliveryInformationModal";
import DeviceConditionContent from "@/Components/PreownedDevice/ModalContents/DeviceConditionContent";
import type { usePreOwnedDevice } from "@/hooks/PreownedDevice/PreOwnedDeviceClient/usePreOwnedDevice";
import type { UsedModelStock } from "@/types/components/PreownedDevice/usedModel.types";

interface AvailableUnitsSectionProps {
  preOwnedDevice: ReturnType<typeof usePreOwnedDevice>;
  brand: unknown;
  listings: unknown;
  pagination: unknown;
  currentPage: number;
  stock: UsedModelStock;
  similarModels: ReactNode;
}

export default function AvailableUnitsSection({ preOwnedDevice, brand, listings, pagination, currentPage, stock, similarModels }: AvailableUnitsSectionProps) {
  const {
    showSpecsModal, setShowSpecsModal, product, showPerksModal, setShowPerksModal,
    showFAQModal, setShowFAQModal, showDeliveryModal, setShowDeliveryModal,
    showConditionModal, setShowConditionModal,
  } = preOwnedDevice;

  return (
    <div className="min-h-screen overflow-y-auto">
      <Banner
        image={rec(brand)?.shop_banner || "/all-product-banner.webp"}
        title={rec(brand)?.name || "Pre-Owned Devices"}
      />
      {/* Top Product Information Section */}
      <TopProductInformationSection preOwnedDevice={preOwnedDevice} stock={stock} />

      {/* Main Content */}
      <MainContent
        preOwnedDevice={preOwnedDevice}
        listings={listings}
        pagination={pagination}
        currentPage={currentPage} stock={stock}
        similarModels={similarModels}
      />

      {/* Technical Specifications Modal */}
      <CommonModal
        isOpen={showSpecsModal}
        onClose={() => setShowSpecsModal(false)}
        title="Technical Specifications"
        icon="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
        gradientFrom="blue-500"
        gradientTo="blue-600"
        borderColor="blue-400"
      >
        <TechnicalSpecsContent product={product} />
      </CommonModal>

      {/* Perks & Benefits Modal */}
      <CommonModal
        isOpen={showPerksModal}
        onClose={() => setShowPerksModal(false)}
        title="Perks & Benefits"
        icon="M12 8v13m0-13V6a2 2 0 112 2h-2zm0 0V5.5A2.5 2.5 0 109.5 8H12zm-7 4h14M5 12a2 2 0 110-4h14a2 2 0 110 4M5 12v7a2 2 0 002 2h10a2 2 0 002-2v-7"
        gradientFrom="teal-500"
        gradientTo="teal-600"
        borderColor="teal-400"
      >
        <PerksContent />
      </CommonModal>

      {/* FAQ Modal */}
      <FAQModal showFAQModal={showFAQModal} setShowFAQModal={setShowFAQModal} />

      {/* Delivery Information Modal */}
      <DeliveryInformationModal
        showDeliveryModal={showDeliveryModal}
        setShowDeliveryModal={setShowDeliveryModal}
      />

      {/* Device Condition Modal */}
      <CommonModal
        isOpen={showConditionModal}
        onClose={() => setShowConditionModal(false)}
        title="Device Condition Guide"
        icon="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
        gradientFrom="indigo-500"
        gradientTo="purple-600"
        borderColor="indigo-400"
        maxWidth="lg:w-[750px]"
      >
        <DeviceConditionContent />
      </CommonModal>
    </div>
  );
}
