import type { useDeviceSidebar } from "@/Components/PreownedDevice/DeviceSidebar/hooks/useDeviceSidebar";

export interface DeviceSidebarSectionProps {
  deviceSidebar: ReturnType<typeof useDeviceSidebar>;
  listing: {};
}
