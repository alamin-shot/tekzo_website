import { Apple, Laptop, Smartphone, Monitor } from "lucide-react";

export const DEVICES = [
  { label: "iPhone", icon: <Apple />, color: "text-violet-600" },
  { label: "MacBook", icon: <Laptop />, color: "text-blue-600" },
  { label: "Samsung", icon: <Smartphone />, color: "text-teal-600" },
  { label: "Android", icon: <Smartphone />, color: "text-pink-600" },
  { label: "All Devices", icon: <Monitor />, color: "text-teal-600" },
];

export const ORBIT_ITEMS = [
  {
    icon: <Apple />,
    pos: "top-0 left-1/2 -translate-x-1/2 -translate-y-1/2",
    color: "text-violet-600",
  },
  {
    icon: <Smartphone />,
    pos: "right-0 top-1/2 translate-x-1/2 -translate-y-1/2",
    color: "text-teal-600",
  },
  {
    icon: <Laptop />,
    pos: "bottom-0 left-1/2 -translate-x-1/2 translate-y-1/2",
    color: "text-blue-600",
  },
  {
    icon: <Smartphone />,
    pos: "left-0 top-1/2 -translate-x-1/2 -translate-y-1/2",
    color: "text-pink-600",
  },
];

export const STATS = [
  { val: "5K+", label: "Devices Fixed" },
  { val: "24h", label: "Turnaround" },
  { val: "100%", label: "Genuine Parts" },
];
