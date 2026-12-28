import type { ShowcaseProduct } from "@/types/components/Showcase/showcase.types";

/** What the claw is doing; it takes no orders unless it is idle. */
export type ClawPhase = "idle" | "travel" | "drop" | "grip" | "lift" | "shown" | "return";

/** Where a product stands between the balls. Units: a hundredth of the machine's drawing, y counted up from the sill. */
export type CatchPlace = {
  /** The middle of the product. */
  x: number;
  bottom: number;
  width: number;
  height: number;
  /** Degrees it leans to the side. */
  tilt: number;
  /** In the second row, behind its neighbours. */
  behind: boolean;
};

export type ClawCatch = { product: ShowcaseProduct; place: CatchPlace };

export type ClawProps = { products: ShowcaseProduct[] };

/** A picture of a part of the machine: its place and size in the drawing, in the same units. */
export type ScenePart = { src: string; x: number; y: number; w: number; h: number };
