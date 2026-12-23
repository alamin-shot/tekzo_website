import type { FilterOption } from "@/types/props/shop";
import type { PricePreset } from "@/types/props/catalogFilter";

export const SORT_OPTIONS: FilterOption[] = [
  { label: "Default", value: "" },
  { label: "Price: Low → High", value: "price_asc" },
  { label: "Price: High → Low", value: "price_desc" },
];

/** Used-device listings also sort by newest. */
export const SORT_OPTIONS_WITH_NEWEST: FilterOption[] = [...SORT_OPTIONS, { label: "Newest first", value: "newest" }];

export const STOCK_OPTIONS: FilterOption[] = [
  { label: "All", value: "" },
  { label: "In Stock", value: "in_stock" },
  { label: "Out of Stock", value: "out_of_stock" },
];

export const PRICE_PRESETS: PricePreset[] = [
  { label: "Under ৳1,000", min: "", max: "1000" },
  { label: "৳1,000 – ৳5,000", min: "1000", max: "5000" },
  { label: "৳5,000 – ৳20,000", min: "5000", max: "20000" },
  { label: "৳20,000 – ৳50,000", min: "20000", max: "50000" },
  { label: "Over ৳50,000", min: "50000", max: "" },
];
