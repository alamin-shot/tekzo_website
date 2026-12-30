import TechnicalSpecificationsButton from "@/Components/PreownedDevice/PreOwnedDeviceClient/TechnicalSpecificationsButton";
import PerksBenefitsButton from "@/Components/PreownedDevice/PreOwnedDeviceClient/PerksBenefitsButton";
import FAQButton from "@/Components/PreownedDevice/PreOwnedDeviceClient/FAQButton";
import DeliveryInfo from "@/Components/PreownedDevice/PreOwnedDeviceClient/DeliveryInfo";
import type { usePreOwnedDevice } from "@/hooks/PreownedDevice/PreOwnedDeviceClient/usePreOwnedDevice";

type ActionInfoCardsSectionProps = Pick<
  ReturnType<typeof usePreOwnedDevice>,
  | "setShowSpecsModal" | "setShowPerksModal" | "setShowFAQModal" | "setShowDeliveryModal"
>;

export default function ActionInfoCardsSection({
  setShowSpecsModal,
  setShowPerksModal,
  setShowFAQModal,
  setShowDeliveryModal,
}: ActionInfoCardsSectionProps) {
  return (
    <div className="lg:col-span-4 flex">
      <div className="flex flex-col gap-3 flex-1 w-full">
        {/* Boxed Action Buttons Group */}
        <div className="bg-gradient-to-br from-gray-50 to-gray-100/50 rounded-2xl p-4 border-2 border-gray-200 shadow-inner flex-1 flex flex-col">
          <div className="flex flex-col gap-2.5">
            {/* Technical Specifications */}
            <TechnicalSpecificationsButton
              setShowSpecsModal={setShowSpecsModal}
            />

            {/* Perks & Benefits */}
            <PerksBenefitsButton setShowPerksModal={setShowPerksModal} />

            {/* FAQ */}
            <FAQButton setShowFAQModal={setShowFAQModal} />
            {/* Delivery Info - Action Button Style */}
            <DeliveryInfo setShowDeliveryModal={setShowDeliveryModal} />
          </div>
        </div>
      </div>
    </div>
  );
}
