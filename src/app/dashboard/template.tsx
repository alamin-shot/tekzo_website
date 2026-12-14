import type { ReactNode } from "react";

// A template (unlike a layout) re-mounts on every dashboard navigation,
// which replays the page-enter animation in dashboard.css (.dash-page).
// Wrapper only: no state, no logic, display:contents keeps the layout as is.
export default function DashboardTemplate({ children }: { children: ReactNode }) {
  return <div className="dash-page contents">{children}</div>;
}
