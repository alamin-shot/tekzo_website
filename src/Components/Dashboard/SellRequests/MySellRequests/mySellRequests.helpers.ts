import { toDateInput } from "@/lib/json";

export function formatDate(dateStr: unknown) {
  if (!dateStr) return "";
  return new Date(toDateInput(dateStr)).toLocaleDateString("en-GB", {
    day: "2-digit",
    month: "short",
    year: "numeric",
    timeZone: "Asia/Dhaka",
  });
}
