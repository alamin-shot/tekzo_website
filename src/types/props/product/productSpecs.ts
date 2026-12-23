import type { ReactNode } from "react";

/** ProductSpecs: the raw specification groups. */
export type ProductSpecsProps = {
  productSpecs?: unknown;
};

/** ProductVideo's per-video card (raw entry). */
export type ProductVideoCardProps = {
  product: unknown;
};

/** Section name → open flag. */
export type OpenSectionMap = Record<string, boolean>;

/** Gift/GiftForUser: `onGiftSelect` receives the raw `gift_id`. */
export type GiftForUserProps = {
  productDetails?: unknown;
  onGiftSelect?: (giftId: unknown) => void;
};

/** Gift/GiftPopup: `productDetails` here is the raw `gift_products` list. */
export type GiftPopupProps = {
  productDetails?: unknown;
  onSelectGift?: (giftId: unknown) => void;
};

export type ProductSelectorPopupProps = {
  isOpen: boolean;
  products: unknown;
  selectedId: unknown;
  onSelectProduct: (giftItem: unknown) => void;
};

/** ProductBenefits / ProductBenefitsFooter: `product` is the selected variant (raw). */
export type ProductBenefitsProps = {
  product?: unknown;
  productDetails?: unknown;
  from?: string;
};

/** ProductBenefitsFooter tile. */
export type BenefitTile = {
  id: string;
  label: string;
  value: unknown;
  altText: string | number;
  iconSrc: string;
};

/** EMI/EMI tile + modal trigger. `product` is the selected variant (raw). */
export type EmiProps = {
  product?: unknown;
  productDetails?: unknown;
  from?: string;
  className?: string;
  disabled?: boolean;
};

export type EmiModalProps = {
  isOpen: boolean;
  onClose: () => void;
  children?: ReactNode;
};

export type EmiModalContentProps = {
  product?: unknown;
};
