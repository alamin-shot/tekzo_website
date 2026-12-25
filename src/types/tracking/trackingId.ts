/** Ids arrive as numbers from the API but some paths stringify them. */
export type TrackingId = string | number;

/** A value copied from API data into the payload as-is. */
export type TrackingValue = unknown;

/** Any entry in window.dataLayer, including GTM's own (`gtm.js`, `gtm.dom`, …). */
export type DataLayerEntry = Record<string, unknown>;

export type GtmIdleEvent = {
  event: "gtm_idle";
};

/** Tag Manager triggers: each starts one company's tags, a moment apart. */
export type TagGroupEvent = {
  event: "tags_meta" | "tags_tiktok" | "tags_clarity";
};

export type WebVitalsInpDetails = {
  inp_target?: string;
  inp_event?: string;
  inp_input_delay?: number;
  inp_processing?: number;
  inp_presentation?: number;
};

export type WebVitalsEvent = WebVitalsInpDetails & {
  event: "web_vitals";
  metric_name: string;
  metric_value: number;
  metric_rating: string;
  metric_id: string;
  metric_navigation_type: string;
  page_path: string;
};

/** ProductViewTracker */
export type ViewItemItem = {
  item_id: TrackingValue;
  item_name: TrackingValue;
  item_brand: TrackingValue;
  item_category: TrackingValue;
  price: TrackingValue;
  quantity: 1;
};

export type ViewItemEvent = {
  event: "view_item";
  ecommerce: {
    value: TrackingValue;
    currency: "BDT";
    items: ViewItemItem[];
  };
};
