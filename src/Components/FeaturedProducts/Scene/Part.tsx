import type { CSSProperties } from "react";
import Image from "next/image";
import { partStyle } from "@/helpers/FeaturedProducts/scenePart.helpers";
import type { ScenePart } from "@/types/components/FeaturedProducts/claw.types";

interface PartProps {
  part: ScenePart;
  className?: string;
  style?: CSSProperties;
  sizes: string;
  /** On the first screen. */
  eager?: boolean;
}

/** One picture of a scene. The scene is described by its text and buttons, so its pictures have no alt text. */
export default function Part({ part, className = "", style, sizes, eager = false }: PartProps) {
  return (
    <span aria-hidden className={`pointer-events-none absolute block select-none ${className}`} style={{ ...partStyle(part), ...style }}>
      <Image src={part.src} alt="" fill sizes={sizes} loading={eager ? "eager" : "lazy"} fetchPriority={eager ? "high" : undefined} draggable={false} />
    </span>
  );
}
