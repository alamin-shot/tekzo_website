import { CircleHelp, PauseCircle, XCircle } from "lucide-react";

/**
 * For statuses outside the delivery flow (step === null, doc §4): on hold,
 * cancelled, returned, expired or unknown. No road, no truck. An unknown
 * status is shown by its own label, never as "Order placed".
 */
export function copyFor(group: string, label: string) {
  switch (group) {
    case "on_hold":
      return { Icon: PauseCircle, text: "This order is on hold. The shop will contact you before it moves again." };
    case "cancelled":
      return { Icon: XCircle, text: `This order was ${label.toLowerCase()}. Any payment is refunded to the original method.` };
    case "returned":
      return { Icon: XCircle, text: "This order was returned." };
    default:
      return { Icon: CircleHelp, text: `Status: ${label}. We'll update this as soon as the shop does.` };
  }
}
