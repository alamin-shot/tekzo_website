import type { FilterOption } from "@/types/props/shop";

export const SORT_OPTIONS: FilterOption[] = [
  { label: "Default", value: "" },
  { label: "Price: Low → High", value: "price_asc" },
  { label: "Price: High → Low", value: "price_desc" },
  { label: "Newest First", value: "newest" },
];

export const BATTERY_HEALTH_OPTIONS: FilterOption[] = [
  { label: "All", value: "" },
  { label: "Below 80%", value: "0-80" },
  { label: "80% - 85%", value: "80-85" },
  { label: "86% - 90%", value: "86-90" },
  { label: "91% - 95%", value: "91-95" },
  { label: "96% - 100%", value: "96-100" },
];

export const STORAGE_OPTIONS: FilterOption[] = [
  { label: "All Storage", value: "" },
  { label: "128GB", value: "128" },
  { label: "256GB", value: "256" },
  { label: "512GB", value: "512" },
  { label: "1TB", value: "1024" },
];

export const inputCls = `h-[38px] w-full bg-gray-50 border border-gray-200 rounded-lg px-3 text-sm text-gray-800
  focus:outline-none focus:ring-1 focus:ring-teal-400 focus:border-teal-400  focus:bg-white transition-all`;
