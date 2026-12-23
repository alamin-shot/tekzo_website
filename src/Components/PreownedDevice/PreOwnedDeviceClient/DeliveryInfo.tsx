import type { usePreOwnedDevice } from "@/Components/PreownedDevice/PreOwnedDeviceClient/hooks/usePreOwnedDevice";

type DeliveryInfoProps = Pick<ReturnType<typeof usePreOwnedDevice>, "setShowDeliveryModal">;

export default function DeliveryInfo({ setShowDeliveryModal }: DeliveryInfoProps) {
  return (
    <button
      onClick={() => setShowDeliveryModal(true)}
      className="flex items-center gap-3 p-3 bg-white rounded-xl hover:bg-amber-50 hover:shadow-md transition-all duration-300 group border border-gray-200 hover:border-amber-400"
    >
      <div className="w-11 h-11 bg-gradient-to-br from-amber-500 to-orange-700 rounded-lg flex items-center justify-center shrink-0 group-hover:scale-110 transition-transform duration-300 shadow-md">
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
            d="M13 10V3L4 14h7v7l9-11h-7z"
          />
        </svg>
      </div>
      <div className="text-left flex-1">
        <p className="text-sm font-bold text-gray-900">
          Fast Delivery
        </p>
        <p className="text-xs text-gray-500">View timeline</p>
      </div>
      <svg
        className="w-5 h-5 text-gray-400 group-hover:text-amber-500 transition-colors"
        fill="none"
        viewBox="0 0 24 24"
        stroke="currentColor"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={2}
          d="M9 5l7 7-7 7"
        />
      </svg>
    </button>
  );
}
