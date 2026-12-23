// --- Status Steps (stepper bar) ---
export const STATUS_STEPS = ["Pending", "Approved", "Processing", "OnWay", "Complete", "Return"];

// --- All steps with code + message ---
export const STEPS = [
  {
    code: 2,
    label: "Pending",
    message:
      "We wanted to inform you that your recent order with TEKZO is currently Pending. Our team is reviewing the details and working diligently to confirm your order. We'll notify you as soon as it progresses to the next stage.",
  },
  {
    code: 3,
    label: "Rejected",
    message:
      "We're sorry to inform you that your order with TEKZO has been Rejected. This may be due to incomplete information, stock issues, or other verification problems. Please contact support if you believe this is a mistake.",
  },
  {
    code: 4,
    label: "Approved",
    message:
      "Congratulations! Your order with TEKZO has been Confirmed. Our fulfillment team is now preparing your items for the next step. You'll receive an update once your order moves into processing.",
  },
  {
    code: 5,
    label: "Processing",
    message:
      "Your order with TEKZO is now Processing. Our team is carefully packing and preparing your items to ensure everything meets our quality standards. We'll let you know as soon as it ships.",
  },
  {
    code: 6,
    label: "OnWay",
    message: "Exciting update! Your order with TEKZO has been Shipped. It's on its way to your delivery address, and you can expect it soon.",
  },
  {
    code: 7,
    label: "Complete",
    message: "Your order with TEKZO has been successfully Delivered. We hope you enjoy your purchase!",
  },
  {
    code: 9,
    label: "Return",
    message: "Your order has been returned successfully. If you have any questions, please contact our support team.",
  },
];
