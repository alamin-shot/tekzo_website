import type { PhotoShape } from "@/types/components/Shop/Offer/offerStage.types";

/** What a shopper can do with a product today. */
export type ShowcaseStatus = "ready" | "soon" | "out";

export type TintName = "mint" | "aqua" | "slate" | "cream" | "peach" | "sun" | "rose" | "lilac" | "indigo";

/** The main colour of a product photo: hue 0 to 360, saturation and lightness 0 to 1. */
export type PhotoColour = { hue: number; saturation: number; lightness: number };

/** What the server read from a product photo; `colour` is null when it couldn't. */
export type ProductLook = { shape: PhotoShape; colour: PhotoColour | null };

/** The fields of a listed product that the showcase cards, scenes and dialogs draw. Prices are in taka. */
export type ShowcaseProduct = {
  id: string;
  slug: string;
  name: string;
  photo: string;
  shape: PhotoShape;
  tint: TintName;
  brand: string;
  category: string;
  status: ShowcaseStatus;
  /** Not in the shop yet, but it can be booked. */
  bookable: boolean;
  /** 0 when the shop hasn't set one. */
  price: number;
  /** The price before the discount; 0 without one. */
  oldPrice: number;
  /** Reward points the order earns; 0 for none. */
  points: number;
  /** Booking money of a pre-order, shown instead of the price; 0 where the page doesn't offer it. */
  booking: number;
  officialWarranty: boolean;
  /** Only filled on pages whose cards mention it. */
  serviceWarranty: boolean;
  /** The paid plan can be added; it is never part of the price. */
  tekzoCare: boolean;
};

export type ShowcaseProductProps = { product: ShowcaseProduct };
