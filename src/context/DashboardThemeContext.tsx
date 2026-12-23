"use client";

import { createContext, useContext } from "react";
import { useShallow } from "zustand/react/shallow";
import type { DashboardThemeContextValue } from "@/types/store";
import type { ChildrenProps } from "@/types/props/context";
import { useDashboardUiStore } from "@/stores/dashboardUi.store";
import { useDashboardThemeSync } from "@/hooks/context/useDashboardThemeSync";

// Compatibility layer over src/stores/dashboardUi.store.ts (P3). Public API
// (DashboardThemeProvider, useDashboardTheme, default export) is unchanged.

// Marks "inside DashboardThemeProvider" so the hook keeps its old error outside it.
const DashboardThemeContext = createContext(false);

export function DashboardThemeProvider({ children }: ChildrenProps) {
  useDashboardThemeSync();

  return <DashboardThemeContext.Provider value={true}>{children}</DashboardThemeContext.Provider>;
}

export function useDashboardTheme(): DashboardThemeContextValue {
  const inside = useContext(DashboardThemeContext);
  const value = useDashboardUiStore(
    useShallow((s) => ({
      theme: s.theme,
      isLight: s.theme === "light",
      isSidebarCollapsed: s.isSidebarCollapsed,
      showPoints: s.showPoints,
      setTheme: s.setTheme,
      toggleTheme: s.toggleTheme,
      toggleSidebar: s.toggleSidebar,
      toggleShowPoints: s.toggleShowPoints,
    })),
  );
  if (!inside) {
    throw new Error("useDashboardTheme must be used within a DashboardThemeProvider");
  }
  return value;
}

export default DashboardThemeContext;
