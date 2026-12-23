import type { useDeviceSidebar } from "@/Components/PreownedDevice/DeviceSidebar/hooks/useDeviceSidebar";

export interface DeviceSidebarPanelProps {
  deviceSidebar: ReturnType<typeof useDeviceSidebar>;
  listing: {};
  isOutOfStock: boolean;
}
