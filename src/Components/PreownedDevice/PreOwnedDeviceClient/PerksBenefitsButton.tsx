import type { usePreOwnedDevice } from "@/Components/PreownedDevice/PreOwnedDeviceClient/hooks/usePreOwnedDevice";

type PerksBenefitsButtonProps = Pick<ReturnType<typeof usePreOwnedDevice>, "setShowPerksModal">;

export default function PerksBenefitsButton({ setShowPerksModal }: PerksBenefitsButtonProps) {
  return (
    <button
      onClick={() => setShowPerksModal(true)}
      className="flex items-center gap-3 p-3 bg-white rounded-xl hover:bg-teal-50 hover:shadow-md transition-all duration-300 group border border-gray-200 hover:border-teal-400"
    >
      <div className="w-11 h-11 bg-gradient-to-br from-teal-500 to-teal-600 rounded-lg flex items-center justify-center shrink-0 group-hover:scale-110 transition-transform duration-300 shadow-md">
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
            d="M12 8v13m0-13V6a2 2 0 112 2h-2zm0 0V5.5A2.5 2.5 0 109.5 8H12zm-7 4h14M5 12a2 2 0 110-4h14a2 2 0 110 4M5 12v7a2 2 0 002 2h10a2 2 0 002-2v-7"
          />
        </svg>
      </div>
      <div className="text-left flex-1">
        <p className="text-sm font-bold text-gray-900">
          Perks & Benefits
        </p>
        <p className="text-xs text-gray-500">What you get</p>
      </div>
      <svg
        className="w-5 h-5 text-gray-400 group-hover:text-teal-500 transition-colors"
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
