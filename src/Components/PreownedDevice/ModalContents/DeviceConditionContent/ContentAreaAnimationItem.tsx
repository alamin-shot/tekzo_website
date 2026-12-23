import ConditionDescription from "@/Components/PreownedDevice/ModalContents/DeviceConditionContent/ConditionDescription";
import type { useDeviceConditionContent } from "@/Components/PreownedDevice/ModalContents/DeviceConditionContent/hooks/useDeviceConditionContent";

interface ContentAreaAnimationItemProps {
  deviceConditionContent: ReturnType<typeof useDeviceConditionContent>;
}

export default function ContentAreaAnimationItem({ deviceConditionContent }: ContentAreaAnimationItemProps) {
  const {
    activeTab, colorClasses, currentColor, tabs, currentCondition,
  } = deviceConditionContent;

  return (
    <div className="space-y-5 animate-[fadeIn_0.3s_ease]">
      {/* How it'll look Section */}
      <ConditionDescription deviceConditionContent={deviceConditionContent} />

      {/* Technical Condition Section */}
      <div className="bg-gradient-to-br from-blue-50 to-blue-100/30 rounded-xl p-5 border border-blue-200">
        <h3 className="text-lg font-bold text-gray-900 mb-3 flex items-center gap-2">
          <span className="text-xl">⚙️</span>
          Technical condition:{" "}
          <span
            className={`px-3 py-1 rounded-lg text-sm ${colorClasses[currentColor].badgeBg} ${colorClasses[currentColor].badgeText}`}
          >
            {tabs.find((t) => t.id === activeTab)?.label}
          </span>
        </h3>

        <p className="text-sm text-gray-700 leading-relaxed">
          {currentCondition.technicalCondition}
        </p>
      </div>

      {/* Features Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        {currentCondition.features.map((feature, idx) => (
          <div
            key={idx}
            className="flex items-center gap-3 p-4 bg-white rounded-xl border border-gray-200 hover:shadow-md transition-all duration-300"
          >
            <div
              className={`w-10 h-10 ${colorClasses[currentColor].iconBg} rounded-lg flex items-center justify-center text-lg shrink-0 shadow-md`}
            >
              {feature.icon}
            </div>
            <p className="text-sm font-semibold text-gray-800">
              {feature.text}
            </p>
          </div>
        ))}
      </div>

      {/* Tekzo Care Badge */}
      <div className="bg-gradient-to-r from-amber-50 to-orange-50 rounded-xl p-5 border-2 border-amber-200">
        <div className="flex items-start gap-3">
          <div className="w-12 h-12 bg-gradient-to-br from-amber-500 to-orange-700 rounded-lg flex items-center justify-center shrink-0 shadow-md">
            <svg
              className="w-6 h-6 text-white"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"
              />
            </svg>
          </div>
          <div>
            <h4 className="text-base font-bold text-gray-900 mb-1">
              Tekzo Care Protection
            </h4>
            <p className="text-sm text-gray-600 leading-relaxed">
              Every pre-owned device includes Tekzo Care - comprehensive
              protection with hassle-free claims, quick replacements, and
              dedicated support for complete peace of mind.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
