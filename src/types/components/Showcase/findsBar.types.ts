import type { ReactNode } from "react";
import type { ShowcaseProduct } from "@/types/components/Showcase/showcase.types";

export type FindsBarProps = {
  products: ShowcaseProduct[];
  isFound: (index: number) => boolean;
  chosen: number;
  choose: (index: number) => void;
  /** "1 of 8 grabbed" */
  count: string;
  note: string;
  /** Shown while the chosen product hasn't been found. */
  hint: ReactNode;
  /** The name of a thumbnail that gives nothing away. */
  hiddenLabel: (index: number) => string;
  /** What stands for a product that hasn't been found. */
  hidden: "box" | "shape";
  /** An extra button beside "Compare". */
  more?: ReactNode;
};
