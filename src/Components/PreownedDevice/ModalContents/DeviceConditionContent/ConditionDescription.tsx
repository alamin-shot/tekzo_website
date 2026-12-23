import type { useDeviceConditionContent } from "@/Components/PreownedDevice/ModalContents/DeviceConditionContent/hooks/useDeviceConditionContent";

interface ConditionDescriptionProps {
  deviceConditionContent: ReturnType<typeof useDeviceConditionContent>;
}

export default function ConditionDescription({ deviceConditionContent }: ConditionDescriptionProps) {
  const {
    colorClasses, currentColor, tabs, activeTab, currentCondition,
  } = deviceConditionContent;

  return (
    <div className="bg-gradient-to-br from-gray-50 to-gray-100/50 rounded-xl p-5 border border-gray-200">
      <h3 className="text-lg font-bold text-gray-900 mb-4 flex items-center gap-2">
        <span className="text-xl">👁️</span>
        How it&apos;ll look:{" "}
        <span
          className={`px-3 py-1 rounded-lg text-sm ${colorClasses[currentColor].badgeBg} ${colorClasses[currentColor].badgeText}`}
        >
          {tabs.find((t) => t.id === activeTab)?.label}
        </span>
      </h3>

      <div className="space-y-3">
        <div className="bg-white rounded-lg p-4 border border-gray-200">
          <p className="text-xs font-bold text-gray-700 mb-1.5 uppercase tracking-wide">
            Screen
          </p>
          <p className="text-sm text-gray-600 leading-relaxed">
            {currentCondition.howItLooks.screen}
          </p>
        </div>

        <div className="bg-white rounded-lg p-4 border border-gray-200">
          <p className="text-xs font-bold text-gray-700 mb-1.5 uppercase tracking-wide">
            Body
          </p>
          <p className="text-sm text-gray-600 leading-relaxed">
            {currentCondition.howItLooks.body}
          </p>
        </div>
      </div>
    </div>
  );
}
