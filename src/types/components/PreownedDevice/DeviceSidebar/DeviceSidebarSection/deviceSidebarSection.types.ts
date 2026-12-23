import type { useDeviceSidebar } from "@/hooks/PreownedDevice/DeviceSidebar/useDeviceSidebar";

export interface DeviceSidebarSectionProps {
  deviceSidebar: ReturnType<typeof useDeviceSidebar>;
  listing: {};
}
