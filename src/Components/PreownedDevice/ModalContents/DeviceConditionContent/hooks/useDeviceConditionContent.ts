import { useDeviceConditionContentConditionData } from "@/Components/PreownedDevice/ModalContents/DeviceConditionContent/hooks/useDeviceConditionContentConditionData";
import { useDeviceConditionContentColorClasses } from "@/Components/PreownedDevice/ModalContents/DeviceConditionContent/hooks/useDeviceConditionContentColorClasses";

export function useDeviceConditionContent() {
  const { tabs, activeTab, setActiveTab, currentColor, currentCondition } = useDeviceConditionContentConditionData();

  const { colorClasses } = useDeviceConditionContentColorClasses();

  return { tabs, activeTab, colorClasses, setActiveTab, currentColor, currentCondition };
}
