// Helper to fire event from anywhere (KNOWN BUG #5: nothing listens — kept).
export function fireCompareAdded(): void {
  if (typeof window !== "undefined") window.dispatchEvent(new Event("compare:added"));
}
