// Map API status values to our STATUS_STEPS keys
export const STATUS_KEY_MAP: Record<string, string> = {
  rejected: "canceled",
  cancel: "canceled",
  cancelled: "canceled",
  complete: "delivered",
  completed: "delivered",
  dispatch: "shipped",
  dispatched: "shipped",
  "ready to ship": "shipped",
  ready_to_ship: "shipped",
  onway: "shipped",
  "on way": "shipped",
  on_way: "shipped",
};
