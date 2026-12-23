import type { usePreOwnedDevice } from "@/Components/PreownedDevice/PreOwnedDeviceClient/hooks/usePreOwnedDevice";

type FAQButtonProps = Pick<ReturnType<typeof usePreOwnedDevice>, "setShowFAQModal">;

export default function FAQButton({ setShowFAQModal }: FAQButtonProps) {
  return (
    <button
      onClick={() => setShowFAQModal(true)}
      className="flex items-center gap-3 p-3 bg-white rounded-xl hover:bg-purple-50 hover:shadow-md transition-all duration-300 group border border-gray-200 hover:border-purple-400"
    >
      <div className="w-11 h-11 bg-gradient-to-br from-purple-500 to-purple-600 rounded-lg flex items-center justify-center shrink-0 group-hover:scale-110 transition-transform duration-300 shadow-md">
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
            d="M8.228 9c.549-1.165 2.03-2 3.772-2 2.21 0 4 1.343 4 3 0 1.4-1.278 2.575-3.006 2.907-.542.104-.994.54-.994 1.093m0 3h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
          />
        </svg>
      </div>
      <div className="text-left flex-1">
        <p className="text-sm font-bold text-gray-900">FAQ</p>
        <p className="text-xs text-gray-500">
          Common questions
        </p>
      </div>
      <svg
        className="w-5 h-5 text-gray-400 group-hover:text-purple-500 transition-colors"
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
