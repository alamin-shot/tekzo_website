import type { OverviewDevice } from "@/types/dashboardView";

export function warrantyText(d: OverviewDevice): string {
  if (d.warranty === "active") return d.daysLeft !== null ? `${d.daysLeft}d warranty` : "Under warranty";
  if (d.warranty === "expired") return "Warranty ended";
  return "No warranty information";
}
