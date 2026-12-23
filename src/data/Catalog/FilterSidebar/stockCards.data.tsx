import { Boxes, PackageCheck, PackageX } from "lucide-react";

/* ── Availability status cards ── */
export const STOCK_CARDS = [
  { value: "", label: "All items", hint: "Everything", icon: <Boxes size={16} /> },
  { value: "in_stock", label: "In stock", hint: "Ready to ship", icon: <PackageCheck size={16} /> },
  { value: "out_of_stock", label: "Out of stock", hint: "Restocking", icon: <PackageX size={16} /> },
];
