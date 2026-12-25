import type { DealTheme, DealTiming, FlashDeal } from "@/types/components/FlashSale/deals.types";

/** Where the visible part of a photo sits, as fractions (0 to 1) of the photo. */
export type PhotoShape = {
  /** False for a photo with its own background. */
  cutout: boolean;
  /** Width divided by height of the whole photo. */
  ratio: number;
  left: number;
  top: number;
  width: number;
  height: number;
};

/** One product on the turntable. Prices are in taka. */
export type StageProduct = {
  id: string;
  href: string;
  name: string;
  photo: string;
  shape: PhotoShape;
  was: number;
  is: number;
  /** Whole percent off; 0 without a discount. */
  percent: number;
};

/** One offer as the stage and its card draw it. */
export type StageOffer = DealTiming & Pick<FlashDeal, "banner"> & {
  href: string;
  theme: DealTheme;
  /** Every product in the offer, not only those on the turntable. */
  count: number;
  maxPercent: number;
  products: StageProduct[];
};

/** How a scene appears: with the page, or from behind the curtain. */
export type StageEntrance = "page" | "curtain";
