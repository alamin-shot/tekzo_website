import type { DealTheme } from "@/types/components/FlashSale/deals.types";
import { contrast, hslToHex, mix, rgbToHsl } from "@/helpers/FlashSale/color.helpers";
export { contrast, mix } from "@/helpers/FlashSale/color.helpers";

const HUE_BINS = 24;
/** Countdown tiles are the stub colour with this much white over it (dealTicket.module.css). */
const TILE = 0.14;
const READABLE = 4.6;

const readable = (on: string, strong: string): boolean =>
  contrast(on, strong) >= READABLE && contrast(on, mix(strong, "#ffffff", TILE)) >= READABLE;

/** The banner's main hue and how vivid it is. Greys, black and white don't vote. */
function mainColour(rgb: Uint8Array): { hue: number; saturation: number } | null {
  const bins = Array.from({ length: HUE_BINS }, () => ({ weight: 0, hue: 0, saturation: 0 }));
  let total = 0;
  for (let i = 0; i + 2 < rgb.length; i += 3) {
    const [h, s, l] = rgbToHsl(rgb[i], rgb[i + 1], rgb[i + 2]);
    // Chroma: how colourful the pixel looks, whatever its lightness.
    const chroma = s * (1 - Math.abs(2 * l - 1));
    if (chroma < 0.08) continue;
    const bin = bins[Math.min(HUE_BINS - 1, Math.floor((h / 360) * HUE_BINS))];
    bin.weight += chroma;
    bin.hue += h * chroma;
    bin.saturation += s * chroma;
    total++;
  }
  // Under 5% coloured pixels: a grey banner with a small logo.
  if (total === 0 || total < rgb.length / 3 / 20) return null;
  const top = bins.reduce((best, bin, i) => (bin.weight > bins[best].weight ? i : best), 0);
  // With its neighbours, so a yellow-to-orange banner gives the gold between them.
  const near = [-1, 0, 1].map((step) => ({ ...bins[(top + step + HUE_BINS) % HUE_BINS], turn: Math.floor((top + step) / HUE_BINS) * 360 }));
  const weight = near.reduce((sum, bin) => sum + bin.weight, 0);
  const hue = near.reduce((sum, bin) => sum + bin.hue + bin.turn * bin.weight, 0) / weight;
  return { hue: (hue + 360) % 360, saturation: near.reduce((sum, bin) => sum + bin.saturation, 0) / weight };
}

/**
 * Section colours from a banner's raw RGB pixels, or null when it has no clear
 * colour. Yellow and orange stay bright under dark text, because darkening them
 * gives brown; every other hue goes deep under white text.
 */
export function themeFromPixels(rgb: Uint8Array): DealTheme | null {
  const main = mainColour(rgb);
  if (!main) return null;
  const { hue, saturation } = main;

  if (hue >= 28 && hue <= 65 && saturation > 0.6) {
    const bright = { tint: hslToHex(hue, 1, 0.82), strong: hslToHex(hue, 1, 0.5), on: hslToHex(hue, 0.9, 0.09) };
    if (readable(bright.on, bright.strong)) return bright;
  }

  const depth = Math.min(0.82, Math.max(0.5, saturation));
  let lightness = 0.4;
  while (lightness > 0.08 && !readable("#ffffff", hslToHex(hue, depth, lightness))) lightness -= 0.01;
  return { tint: hslToHex(hue, 0.48, 0.87), strong: hslToHex(hue, depth, lightness), on: "#ffffff" };
}
