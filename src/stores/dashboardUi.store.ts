import { create } from "zustand";
import {
  canAnimateTheme, isThemeTransitioning, runThemeRipple, themeRippleOrigin,
} from "@/stores/dashboardUi/themeTransition";
import type { DashboardTheme, DashboardUiStore, ThemeToggleOrigin } from "@/types/store";

// Dashboard UI preferences (was React state inside DashboardThemeProvider).
//
// Storage parity: the same three keys and string values as before —
// dash_theme ("light" | "dark"), dash_sidebar_collapsed ("true" | "false"),
// dash_show_points ("true" | "false"). No `persist` middleware (it would
// replace them with one JSON blob).
//
// Hydration: defaults (light / expanded / points shown) on server and first
// client render; DashboardThemeProvider calls hydrate() after mount, which
// applies stored values in a microtask, exactly as before.

const THEME_KEY = "dash_theme";
const SIDEBAR_KEY = "dash_sidebar_collapsed";
const POINTS_KEY = "dash_show_points";

const save = (key: string, value: string): void => {
  try {
    localStorage.setItem(key, value);
  } catch {}
};

export const useDashboardUiStore = create<DashboardUiStore>()((set, get) => ({
  theme: "light",
  isSidebarCollapsed: false,
  showPoints: true,

  hydrate: () => {
    try {
      const storedTheme = localStorage.getItem(THEME_KEY);
      const storedSidebar = localStorage.getItem(SIDEBAR_KEY);
      const storedPoints = localStorage.getItem(POINTS_KEY);

      queueMicrotask(() => {
        if (storedTheme === "light" || storedTheme === "dark") {
          set({ theme: storedTheme });
        } else {
          set({ theme: "light" });
        }

        if (storedSidebar !== null) {
          set({ isSidebarCollapsed: storedSidebar === "true" });
        }

        if (storedPoints !== null) {
          set({ showPoints: storedPoints === "true" });
        }
      });
    } catch {
      // Fallback gracefully if localStorage is unavailable
    }
  },

  setTheme: (newTheme) => {
    const val: DashboardTheme = newTheme === "light" ? "light" : "dark";
    set({ theme: val });
    save(THEME_KEY, val);
  },

  // Circular ripple View Transition toggle
  toggleTheme: (event?: ThemeToggleOrigin | null) => {
    if (isThemeTransitioning()) return;

    const origin = themeRippleOrigin(event);
    const nextTheme: DashboardTheme = get().theme === "dark" ? "light" : "dark";
    const applyTheme = () => {
      set({ theme: nextTheme });
      save(THEME_KEY, nextTheme);
    };

    if (canAnimateTheme()) runThemeRipple(origin, applyTheme);
    else applyTheme();
  },

  // Toggle sidebar collapsed mode (72px mini <-> 285px expanded)
  toggleSidebar: () => {
    const next = !get().isSidebarCollapsed;
    save(SIDEBAR_KEY, String(next));
    set({ isSidebarCollapsed: next });
  },

  // Toggle points visibility
  toggleShowPoints: () => {
    const next = !get().showPoints;
    save(POINTS_KEY, String(next));
    set({ showPoints: next });
  },
}));

// Selectors
export const selectDashboardTheme = (s: DashboardUiStore): DashboardTheme => s.theme;
export const selectIsLight = (s: DashboardUiStore): boolean => s.theme === "light";
