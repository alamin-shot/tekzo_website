import { useDeviceConditionContentConditionData } from "@/hooks/PreownedDevice/ModalContents/DeviceConditionContent/useDeviceConditionContentConditionData";
import { useDeviceConditionContentColorClasses } from "@/hooks/PreownedDevice/ModalContents/DeviceConditionContent/useDeviceConditionContentColorClasses";

export function useDeviceConditionContent() {
  const { tabs, activeTab, setActiveTab, currentColor, currentCondition } = useDeviceConditionContentConditionData();

  const { colorClasses } = useDeviceConditionContentColorClasses();

  return { tabs, activeTab, colorClasses, setActiveTab, currentColor, currentCondition };
}
