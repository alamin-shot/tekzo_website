/** UsedDevice/WhyChooseSection (API siteName, rendered as given). */
export type WhyChooseSectionProps = {
  brandName?: unknown;
};

/** /used-device query builder input (searchParams values pass through). */
export type UsedDeviceQueryInput = {
  page?: unknown;
  brand?: unknown;
  category?: unknown;
  search?: unknown;
  min_price?: unknown;
  max_price?: unknown;
  stock?: unknown;
  sort_by?: unknown;
};

/** Refurbished/RefurbishedProductGrid (/refurbished; searchParams values pass through). */
export type RefurbishedProductGridProps = {
  initialProducts?: unknown;
  brands?: unknown;
  initialBrand?: unknown;
  initialSearch?: unknown;
  /** API pagination block (server paging, 48 per page). */
  pagination?: unknown;
  currentPage?: number;
};

/** RefurbishedProductGrid applyFilters overrides (select / input values). */
export type RefurbishedFilterOverrides = {
  sort_by?: string;
  stock?: string;
  min_price?: string;
  max_price?: string;
};

/** SellYourDevice/SellYourDeviceContent (/sell-your-device). */
export type SellYourDeviceContentProps = {
  isLoggedIn: boolean;
};

/** SellYourDevice form (sell / edit request). Values loaded from the API pass through as given. */
export type SellDeviceForm = {
  ad_title: unknown;
  category_id: unknown;
  new_district_id: unknown;
  brand_id: unknown;
  model: unknown;
  condition: unknown;
  ram: unknown;
  storage: unknown;
  color: unknown;
  is_exchange_possible: boolean;
  description: unknown;
  phone_number: unknown;
  video_url: unknown;
  asking_price: unknown;
  is_negotiable: boolean;
};

export type SellDeviceField = keyof SellDeviceForm;

export type SellDeviceFeature = {
  key: unknown;
  value: unknown;
};
