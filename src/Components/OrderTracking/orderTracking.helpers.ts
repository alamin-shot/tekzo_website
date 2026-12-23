import { fieldsOf } from "@/lib/json";
import { STATUS_KEY_MAP } from "@/Components/OrderTracking/orderTracking.data2";
import { STATUS_STEPS } from "@/Components/OrderTracking/orderTracking.data";

// A display value from the API: strings / numbers as text, objects by their name / title / label / value.
export function str(val: unknown, fallback = ""): unknown {
  if (val === null || val === undefined) return fallback;
  if (typeof val === "string") return val;
  if (typeof val === "number") return String(val);
  if (typeof val === "object")
    return fieldsOf(val).name || fieldsOf(val).title || fieldsOf(val).label || fieldsOf(val).value || fallback;
  return fallback;
}

export function normalizeStatus(raw: unknown) {
  const lower = (typeof raw === "string" ? raw.toLowerCase() : undefined) || "";
  return STATUS_KEY_MAP[lower] || lower;
}

export function getStatusIndex(key: string) {
  return STATUS_STEPS.findIndex((s) => s.key === key);
}
