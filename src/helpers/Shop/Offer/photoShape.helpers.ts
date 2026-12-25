import type { CSSProperties } from "react";
import type { PhotoShape } from "@/types/components/Shop/Offer/offerStage.types";
import { WHOLE_PHOTO } from "@/data/Shop/Offer/offerStage.data";

/** Fainter than this (0 to 255) counts as empty: soft shadows would hold the product off the table. */
const VISIBLE = 40;
/** Less see-through than this and the photo has its own background. */
const CLEAR_SHARE = 0.04;

/** Finds the product in a photo's raw RGBA pixels, without the empty edges around it. */
export function photoShape(rgba: Uint8Array, width: number, height: number): PhotoShape {
  const whole = { ...WHOLE_PHOTO, ratio: width && height ? width / height : 1 };
  let [left, top, right, bottom, clear] = [width, height, -1, -1, 0];
  for (let y = 0; y < height; y++) {
    for (let x = 0; x < width; x++) {
      if (rgba[(y * width + x) * 4 + 3] < VISIBLE) {
        clear++;
        continue;
      }
      left = Math.min(left, x);
      right = Math.max(right, x);
      top = Math.min(top, y);
      bottom = Math.max(bottom, y);
    }
  }
  if (right < 0 || clear < width * height * CLEAR_SHARE) return whole;
  return { ...whole, cutout: true, left: left / width, top: top / height, width: (right - left + 1) / width, height: (bottom - top + 1) / height };
}

/** Sizes the photo so the product itself fills its place: centred, standing on the bottom edge. */
export function photoStyle({ ratio, left, top, width, height }: PhotoShape): Pick<CSSProperties, "left" | "top" | "width" | "height"> {
  // In units of the photo's height
  const [productWidth, productHeight] = [width * ratio, height];
  const zoom = 1 / Math.max(productWidth, productHeight);
  const percent = (value: number) => `${(value * 100).toFixed(3)}%`;
  return {
    left: percent(0.5 - (left * ratio + productWidth / 2) * zoom),
    top: percent(1 - (top + height) * zoom),
    width: percent(ratio * zoom),
    height: percent(zoom),
  };
}
