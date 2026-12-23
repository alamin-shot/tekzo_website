import { usePathname, useRouter } from "next/navigation";
import { useState } from "react";
import { rec } from "@/lib/json";
import type { SidebarTooltip } from "@/types/props/dashboard";
import { useDashboardTheme } from "@/context/DashboardThemeContext";

interface UseSidebarStateParams {
  user: unknown;
}

export function useSidebarState({ user }: UseSidebarStateParams) {
  const pathname = usePathname();
  const router = useRouter();
  const [profileUser, setProfileUser] = useState<unknown>(user);
  const pu = rec(profileUser);
  const [loggingOut, setLoggingOut] = useState(false);

  // WhatsApp-style hover popup state for collapsed mode
  const [hoveredTooltip, setHoveredTooltip] = useState<SidebarTooltip | null>(null);

  const { isLight, isSidebarCollapsed, toggleSidebar } = useDashboardTheme();

  // Follow a new `user` prop (adjusting state during render, not in an effect);
  // local profile updates still win until the prop itself changes.
  const [syncedUser, setSyncedUser] = useState<unknown>(user);

  return {
    syncedUser, setSyncedUser, setProfileUser, isSidebarCollapsed, hoveredTooltip,
    setHoveredTooltip, pathname, loggingOut, setLoggingOut, router, isLight, toggleSidebar,
    pu,
  };
}
