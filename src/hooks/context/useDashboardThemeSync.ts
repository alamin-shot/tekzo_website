import { useEffect } from "react";
import { useDashboardUiStore } from "@/stores/dashboardUi.store";

/** Loads the saved theme and puts it on <html>. Used once, by DashboardThemeProvider. */
export function useDashboardThemeSync(): void {
  const hydrate = useDashboardUiStore((s) => s.hydrate);
  const theme = useDashboardUiStore((s) => s.theme);

  // 1. Hydrate preferences from localStorage on client mount
  useEffect(() => {
    hydrate();
  }, [hydrate]);

  // 2. Synchronize theme class on document element (removed on unmount,
  //    i.e. when leaving the dashboard — as before).
  useEffect(() => {
    if (typeof document !== "undefined") {
      if (theme === "light") {
        document.documentElement.classList.add("light");
        document.documentElement.classList.remove("dark");
      } else {
        document.documentElement.classList.add("dark");
        document.documentElement.classList.remove("light");
      }
    }

    return () => {
      if (typeof document !== "undefined") {
        document.documentElement.classList.remove("light");
        document.documentElement.classList.remove("dark");
      }
    };
  }, [theme]);
}
