import type { useDeviceSidebar } from "@/hooks/PreownedDevice/DeviceSidebar/useDeviceSidebar";

export interface DeviceSidebarPanelProps {
  deviceSidebar: ReturnType<typeof useDeviceSidebar>;
  listing: {};
  isOutOfStock: boolean;
}
