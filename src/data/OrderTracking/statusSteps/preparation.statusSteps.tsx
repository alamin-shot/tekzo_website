import type { TrackingStep } from "@/types/props/checkout";

export const PREPARATION_STATUS_STEPS: TrackingStep[] = [
  {
    key: "pending",
    label: "Pending",
    icon: (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        className="w-5 h-5"
      >
        <rect x="3" y="4" width="18" height="18" rx="2" />
        <line x1="16" y1="2" x2="16" y2="6" />
        <line x1="8" y1="2" x2="8" y2="6" />
        <line x1="3" y1="10" x2="21" y2="10" />
      </svg>
    ),
    message:
      "We wanted to inform you that your recent order is currently pending. Our team is working diligently to confirm your order, and we will notify you as soon as it progresses to the next stage.",
  },
  {
    key: "confirmed",
    label: "Confirmed",
    icon: (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.5"
        className="w-5 h-5"
      >
        <polyline points="20 6 9 17 4 12" />
      </svg>
    ),
    message:
      "We are pleased to confirm that your order has been successfully processed. Thank you for choosing us, and we truly appreciate your support!",
  },
  {
    key: "canceled",
    label: "Canceled",
    icon: (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.5"
        className="w-5 h-5"
      >
        <line x1="18" y1="6" x2="6" y2="18" />
        <line x1="6" y1="6" x2="18" y2="18" />
      </svg>
    ),
    message:
      "We wanted to let you know that your order has been canceled. This may have occurred due to a request or verification issue. If you need further assistance, our team is always here to help.",
  },
  {
    key: "processing",
    label: "Processing",
    icon: (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        className="w-5 h-5"
      >
        <rect x="2" y="7" width="20" height="14" rx="2" />
        <path d="M16 7V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v2" />
        <line x1="12" y1="12" x2="12" y2="16" />
        <line x1="10" y1="14" x2="14" y2="14" />
      </svg>
    ),
    message:
      "Your order is currently being processed. Our team is carefully preparing your items for shipment, and we will notify you once it moves to the next stage.",
  },
];
