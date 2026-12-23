import CommonModal from "@/Components/PreownedDevice/CommonModal";
import DeliveryContent from "@/Components/PreownedDevice/ModalContents/DeliveryContent";
import type { usePreOwnedDevice } from "@/Components/PreownedDevice/PreOwnedDeviceClient/hooks/usePreOwnedDevice";

type DeliveryInformationModalProps = Pick<
  ReturnType<typeof usePreOwnedDevice>,
  | "showDeliveryModal" | "setShowDeliveryModal"
>;

export default function DeliveryInformationModal({ showDeliveryModal, setShowDeliveryModal }: DeliveryInformationModalProps) {
  return (
    <CommonModal
      isOpen={showDeliveryModal}
      onClose={() => setShowDeliveryModal(false)}
      title="Delivery Information"
      icon="M13 10V3L4 14h7v7l9-11h-7z"
      gradientFrom="amber-500"
      gradientTo="orange-700"
      borderColor="amber-400"
      maxWidth="lg:w-[650px]"
    >
      <DeliveryContent />
    </CommonModal>
  );
}
