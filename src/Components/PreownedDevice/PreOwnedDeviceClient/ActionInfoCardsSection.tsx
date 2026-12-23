import TechnicalSpecificationsButton from "@/Components/PreownedDevice/PreOwnedDeviceClient/TechnicalSpecificationsButton";
import PerksBenefitsButton from "@/Components/PreownedDevice/PreOwnedDeviceClient/PerksBenefitsButton";
import FAQButton from "@/Components/PreownedDevice/PreOwnedDeviceClient/FAQButton";
import DeliveryInfo from "@/Components/PreownedDevice/PreOwnedDeviceClient/DeliveryInfo";
import type { usePreOwnedDevice } from "@/Components/PreownedDevice/PreOwnedDeviceClient/hooks/usePreOwnedDevice";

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
            {/* Live Viewers - Eye Icon Design */}
            <div className="flex items-center gap-3 p-3 bg-gradient-to-br from-red-50 to-pink-50 rounded-xl shadow-sm border border-red-200">
              <div className="w-11 h-11 bg-gradient-to-br from-red-500 to-pink-500 rounded-lg flex items-center justify-center shrink-0 shadow-md">
                <svg
                  className="w-5 h-5 text-white"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"
                  />
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"
                  />
                </svg>
              </div>
              <div className="text-left flex-1">
                <p className="text-sm font-bold text-gray-900">
                  <span className="text-red-600 font-extrabold">
                    21
                  </span>{" "}
                  people
                </p>
                <p className="text-xs text-gray-500">
                  viewing this now
                </p>
              </div>
              <div className="w-2 h-2 bg-red-500 rounded-full animate-pulse shadow-lg"></div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
