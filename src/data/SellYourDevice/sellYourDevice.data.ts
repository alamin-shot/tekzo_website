import type { SellDeviceForm } from "@/types/props/product";

// ─── Constants ───────────────────────────────────────────────────────────────
export const CONDITIONS = [
  { label: "Brand New", value: "brand_new" },
  { label: "Like New", value: "like_new" },
  { label: "Good", value: "good" },
  { label: "Fair", value: "fair" },
  { label: "Poor", value: "poor" },
];

export const RAM_OPTIONS = [
  "1 GB",
  "2 GB",
  "3 GB",
  "4 GB",
  "6 GB",
  "8 GB",
  "12 GB",
  "16 GB",
  "Other",
];

export const ROM_OPTIONS = [
  "8 GB",
  "16 GB",
  "32 GB",
  "64 GB",
  "128 GB",
  "256 GB",
  "512 GB",
  "1 TB",
  "Other",
];

export const COLORS = [
  "Black",
  "White",
  "Silver",
  "Gold",
  "Blue",
  "Red",
  "Green",
  "Purple",
  "Pink",
  "Grey",
  "Other",
];

export const CHUNK_SIZE = 1024 * 1024;

export const PRIMARY = "#fe762d";

export const SECONDARY = "#18ac8f";

export const emptyForm: SellDeviceForm = {
  ad_title: "",
  category_id: "",
  new_district_id: "",
  brand_id: "",
  model: "",
  condition: "",
  ram: "",
  storage: "",
  color: "",
  is_exchange_possible: false,
  description: "",
  phone_number: "",
  video_url: "",
  asking_price: "",
  is_negotiable: false,
};
