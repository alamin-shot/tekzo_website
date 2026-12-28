import { rgbToHsl } from "@/helpers/FlashSale/color.helpers";
import { HUE_TINTS, MIN_SATURATION, PLAIN_TINTS } from "@/data/Showcase/tints.data";
import type { PhotoColour, TintName } from "@/types/components/Showcase/showcase.types";

/** Hues are counted in groups of 15 degrees. */
const GROUPS = 24;

/** The colour that covers most of a product, from its photo's raw RGBA pixels; null for an empty photo. */
export function photoColour(rgba: Uint8Array): PhotoColour | null {
  const weights = new Array<number>(GROUPS).fill(0);
  let [pixels, lightness] = [0, 0];
  for (let i = 0; i < rgba.length; i += 4) {
    if (rgba[i + 3] < 128) continue;
    const [h, s, l] = rgbToHsl(rgba[i], rgba[i + 1], rgba[i + 2]);
    pixels++;
    lightness += l;
    // Vividness: near black and near white the saturation says nothing about what the eye sees
    weights[Math.floor(h / (360 / GROUPS)) % GROUPS] += s * (1 - Math.abs(2 * l - 1));
  }
  if (!pixels) return null;
  const strongest = weights.indexOf(Math.max(...weights));
  return { hue: (strongest + 0.5) * (360 / GROUPS), saturation: weights[strongest] / pixels * 2, lightness: lightness / pixels };
}

/** A tint for each product of a list, never the same as the one before it. */
export function pickTints(colours: (PhotoColour | null)[], ids: string[]): TintName[] {
  const tints: TintName[] = [];
  colours.forEach((colour, index) => {
    const before = tints[index - 1];
    const group = colour && colour.saturation >= MIN_SATURATION ? HUE_TINTS.find(({ upTo }) => colour.hue <= upTo) : undefined;
    const start = Number(ids[index]) % PLAIN_TINTS.length || 0;
    const choices = group?.tints ?? [...PLAIN_TINTS.slice(start), ...PLAIN_TINTS.slice(0, start)];
    tints.push(choices.find((tint) => tint !== before) ?? choices[0]);
  });
  return tints;
}
