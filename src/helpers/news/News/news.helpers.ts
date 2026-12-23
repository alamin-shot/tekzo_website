import { toDateInput } from "@/lib/json";

export function formatDate(dateStr: unknown): string | null {
  if (!dateStr) return null;
  // timeZone must be pinned — without it, toLocaleDateString uses the
  // runtime's local zone, which differs between the server (UTC) and a
  // Bangladesh browser (UTC+6), flipping the calendar date for timestamps
  // near midnight UTC and causing a hydration mismatch (React error #418).
  return new Date(toDateInput(dateStr)).toLocaleDateString("en-GB", {
    day: "2-digit",
    month: "short",
    year: "numeric",
    timeZone: "Asia/Dhaka",
  });
}
