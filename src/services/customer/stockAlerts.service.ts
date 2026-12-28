import { STOCK_ALERTS_MOCKED } from "@/config/features";
import { isList } from "@/lib/json";

// "Notify me" and "Tell me when it's back". There is no backend for these yet, so
// this is a demo that remembers the choice in this browser. When the endpoint
// exists (docs/backend-handoff/new-arrivals-alerts-and-sections.md), call it here.

const KEY = "tekzo-demo-alerts";

export function readStockAlerts(): string[] {
  if (!STOCK_ALERTS_MOCKED) return [];
  try {
    const stored: unknown = JSON.parse(localStorage.getItem(KEY) ?? "[]");
    return isList(stored) ? stored.filter((slug): slug is string => typeof slug === "string") : [];
  } catch {
    return [];
  }
}

export async function addStockAlert(slug: string): Promise<string[]> {
  if (!STOCK_ALERTS_MOCKED) throw new Error("Stock alerts are switched off");
  const alerts = [...new Set([...readStockAlerts(), slug])];
  localStorage.setItem(KEY, JSON.stringify(alerts));
  return alerts;
}
