import type { ReactNode } from "react";

/** A photo picked in SellYourDevice, uploaded in chunks. */
export type SellDeviceImage = {
  localId: string;
  file: File;
  url: string;
  path: string | null;
  progress: unknown;
  uploading: boolean;
  error: unknown;
};

/** The RAM / Storage / Color selects. */
export type SellSpecSelect = {
  label: string;
  field: "ram" | "storage" | "color";
  options: string[];
};

export type FlatCategory = {
  id: unknown;
  label: string;
};

/** Body for POST / PATCH /customer/sell-device-requests (key order as sent). */
export type SellDevicePayload = {
  ad_title: string;
  category_id: number;
  brand_id: number | null;
  new_district_id: number | null;
  model: string;
  condition: unknown;
  ram: unknown;
  storage: unknown;
  color: unknown;
  is_exchange_possible: boolean;
  asking_price: number;
  is_negotiable: boolean;
  description: string;
  phone_number: string;
  video_url: string | null;
  images: { path: string | null; is_primary: boolean }[];
  features: { feature_name: string; feature_value: string }[];
  remove_image_ids?: unknown[];
};

export type SellYourDeviceProps = {
  categories?: unknown;
  brands?: unknown;
  districts?: unknown;
  requestId?: unknown;
};

export type SellLabelProps = {
  children: ReactNode;
  required?: boolean;
};

export type SellErrorProps = {
  msg?: unknown;
};

export type SellSectionCardProps = {
  title: ReactNode;
  icon: ReactNode;
  children: ReactNode;
};
