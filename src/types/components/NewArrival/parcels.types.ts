import type { ShowcaseProduct } from "@/types/components/Showcase/showcase.types";

/** closed: taped shut. peel: the tape comes off. open: the flaps swing and the product rises. */
export type ParcelStep = "closed" | "peel" | "open";

/** A parcel's place in the scene, in units of 1/1840 of the scene's width. */
export type ParcelSlot = "front" | "right" | "left" | "small";

export type ParcelsProps = { products: ShowcaseProduct[] };
