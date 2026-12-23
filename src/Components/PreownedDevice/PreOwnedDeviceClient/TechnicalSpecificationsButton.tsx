import type { usePreOwnedDevice } from "@/Components/PreownedDevice/PreOwnedDeviceClient/hooks/usePreOwnedDevice";

type TechnicalSpecificationsButtonProps = Pick<ReturnType<typeof usePreOwnedDevice>, "setShowSpecsModal">;

export default function TechnicalSpecificationsButton({ setShowSpecsModal }: TechnicalSpecificationsButtonProps) {
  return (
    <button
      onClick={() => setShowSpecsModal(true)}
      className="flex items-center gap-3 p-3 bg-white rounded-xl hover:bg-blue-50 hover:shadow-md transition-all duration-300 group border border-gray-200 hover:border-blue-400"
    >
      <div className="w-11 h-11 bg-gradient-to-br from-blue-500 to-blue-600 rounded-lg flex items-center justify-center shrink-0 group-hover:scale-110 transition-transform duration-300 shadow-md">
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
            d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
          />
        </svg>
      </div>
      <div className="text-left flex-1">
        <p className="text-sm font-bold text-gray-900">
          Technical Specs
        </p>
        <p className="text-xs text-gray-500">View details</p>
      </div>
      <svg
        className="w-5 h-5 text-gray-400 group-hover:text-blue-500 transition-colors"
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
