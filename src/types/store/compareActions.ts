import type { CompareState } from "@/types/store";

export type CompareActionsValue = {
  addToCompare: (product: unknown) => void;
  removeFromCompare: (index: number) => void;
  clearCompare: () => void;
};

export type CompareStore = CompareState &
  CompareActionsValue & {
    /** Reads localStorage once after mount (CompareProvider). */
    hydrate: () => void;
  };

/** What useCompare() returns. */
export type CompareContextValue = CompareState & CompareActionsValue;

// ─── Dashboard UI preferences ───────────────────────────────────────────

export type DashboardTheme = "light" | "dark";

export type DashboardUiState = {
  theme: DashboardTheme;
  isSidebarCollapsed: boolean;
  showPoints: boolean;
};

/** Event-like object toggleTheme reads the ripple origin from (click event, or anything with clientX/clientY). */
export type ThemeToggleOrigin = {
  currentTarget?: unknown;
  target?: unknown;
  clientX?: unknown;
  clientY?: unknown;
};

export type DashboardUiActions = {
  setTheme: (theme: unknown) => void;
  toggleTheme: (event?: ThemeToggleOrigin | null) => void;
  toggleSidebar: () => void;
  toggleShowPoints: () => void;
  /** Reads the three dash_* localStorage keys once after mount. */
  hydrate: () => void;
};

export type DashboardUiStore = DashboardUiState & DashboardUiActions;

/** What useDashboardTheme() returns (adds the derived `isLight`). */
export type DashboardThemeContextValue = DashboardUiState &
  Omit<DashboardUiActions, "hydrate"> & {
    isLight: boolean;
  };
