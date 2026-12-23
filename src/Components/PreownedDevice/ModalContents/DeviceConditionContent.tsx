"use client";

import { useDeviceConditionContent } from "@/Components/PreownedDevice/ModalContents/DeviceConditionContent/hooks/useDeviceConditionContent";
import ContentAreaAnimationItem from "@/Components/PreownedDevice/ModalContents/DeviceConditionContent/ContentAreaAnimationItem";

export default function DeviceConditionContent() {
  const deviceConditionContent = useDeviceConditionContent();
  const { tabs, activeTab, colorClasses, setActiveTab } = deviceConditionContent;

  return (
    <div className="space-y-6">
      {/* Tab Navigation */}
      <div className="flex flex-wrap gap-3">
        {tabs.map((tab) => {
          const isActive = activeTab === tab.id;
          const colors = colorClasses[tab.color];

          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`
                flex-1 min-w-[140px] px-6 py-3.5 rounded-xl text-sm font-bold 
                transition-all duration-300 border-2
                hover:scale-105 active:scale-95 shadow-md
                ${isActive ? `${colors.activeBg} ${colors.activeBorder} ${colors.activeText}` : `${colors.inactiveBg} ${colors.inactiveBorder} ${colors.inactiveText} hover:${colors.activeBorder}`}
              `}
            >
              {tab.label}
            </button>
          );
        })}
      </div>

      {/* Content Area with Animation */}
      <ContentAreaAnimationItem
        key={activeTab}
        deviceConditionContent={deviceConditionContent}
      />
    </div>
  );
}
