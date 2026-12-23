import type { TrackingStep } from "@/types/props/checkout";

export const DELIVERY_STATUS_STEPS: TrackingStep[] = [
  {
    key: "shipped",
    label: "Shipped",
    icon: (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        className="w-5 h-5"
      >
        <rect x="1" y="3" width="15" height="13" rx="1" />
        <path d="M16 8h4l3 5v3h-7V8z" />
        <circle cx="5.5" cy="18.5" r="2.5" />
        <circle cx="18.5" cy="18.5" r="2.5" />
      </svg>
    ),
    message:
      "Great news! Your order has been shipped. Your package is now on its way, and you will be updated once it reaches the next step.",
  },
  {
    key: "delivered",
    label: "Delivered",
    icon: (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        className="w-5 h-5"
      >
        <polyline points="9 11 12 14 22 4" />
        <path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11" />
      </svg>
    ),
    message:
      "We're happy to inform you that your order has been successfully delivered. We truly appreciate your trust and hope you enjoy your purchase!",
  },
  {
    key: "return",
    label: "Return",
    icon: (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        className="w-5 h-5"
      >
        <polyline points="1 4 1 10 7 10" />
        <path d="M3.51 15a9 9 0 1 0 .49-3.51" />
      </svg>
    ),
    message:
      "Your return has been initiated and is being processed. Our team will review the returned items and keep you updated on your refund or replacement status.",
  },
];
