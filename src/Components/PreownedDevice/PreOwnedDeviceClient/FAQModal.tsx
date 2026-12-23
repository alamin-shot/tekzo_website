import CommonModal from "@/Components/PreownedDevice/CommonModal";
import FAQContent from "@/Components/PreownedDevice/ModalContents/FAQContent";
import type { usePreOwnedDevice } from "@/Components/PreownedDevice/PreOwnedDeviceClient/hooks/usePreOwnedDevice";

type FAQModalProps = Pick<
  ReturnType<typeof usePreOwnedDevice>,
  | "showFAQModal" | "setShowFAQModal"
>;

export default function FAQModal({ showFAQModal, setShowFAQModal }: FAQModalProps) {
  return (
    <CommonModal
      isOpen={showFAQModal}
      onClose={() => setShowFAQModal(false)}
      title="Frequently Asked Questions"
      icon="M8.228 9c.549-1.165 2.03-2 3.772-2 2.21 0 4 1.343 4 3 0 1.4-1.278 2.575-3.006 2.907-.542.104-.994.54-.994 1.093m0 3h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
      gradientFrom="purple-500"
      gradientTo="purple-600"
      borderColor="purple-400"
      maxWidth="lg:w-[700px]"
    >
      <FAQContent />
    </CommonModal>
  );
}
