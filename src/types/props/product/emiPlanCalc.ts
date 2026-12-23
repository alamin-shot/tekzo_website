/** EmiModalContent: one plan recalculated for the entered amount. */
export type EmiPlanCalc = {
  months: number;
  charge_percent: number;
  monthly_emi: number;
  effective_cost: number;
};

/** A raw /emi-list bank with its plans recalculated. */
export type EmiBankCalc = Record<string, unknown> & {
  installments: EmiPlanCalc[];
};

/** EmiModalContent table row. */
export type EmiPlanRow = {
  month: number;
  emi: string;
  rate: string;
  cost: string;
};

/** ProductReview: the raw reviews payload (`slug` is passed but unused). */
export type ProductReviewProps = {
  slug?: unknown;
  initialData?: unknown;
};

/** ProductReview star row; `rating` is a raw API value. */
export type StarRatingProps = {
  rating: unknown;
  size?: string;
};

/** Tekzo Care plan chosen on the PDP (values are raw API fields); null = none. */
export type CareSelection = {
  planId: unknown;
  planName: unknown;
  amount: unknown;
  care_id: unknown;
} | null;

/** getAmountData() result in the Tekzo Care components. */
export type CareAmountData = {
  amount: unknown;
  variant_id: unknown;
  care_id: unknown;
};

export type TekzoCareCardProps = {
  careData?: unknown;
  selectedVariant?: unknown;
  selectedCare?: unknown;
  onCareSelect?: (care: CareSelection) => void;
};

/** UsedDevice TekzoCareCard (dropdown card; `productDetail` is accepted but unused). */
export type UsedTekzoCareCardProps = TekzoCareCardProps & {
  productDetail?: unknown;
};

/** TekzoCarePopup (no importers). */
export type TekzoCarePopupProps = {
  isOpen?: boolean;
  careData?: unknown;
  selectedVariant?: unknown;
  onSelectCare?: (care: CareSelection) => void;
};
