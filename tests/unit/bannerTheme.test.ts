import { describe, expect, it } from "vitest";
import { contrast, mix, themeFromPixels } from "@/helpers/FlashSale/bannerTheme.helpers";
import { DEFAULT_DEAL_THEME } from "@/data/FlashSale/dealTheme.data";
import type { DealTheme } from "@/types/components/FlashSale/deals.types";

const fill = (...rgb: number[]) => Uint8Array.from(Array.from({ length: 400 }, () => rgb).flat());
const readable = (theme: DealTheme) => Math.min(contrast(theme.on, theme.strong), contrast(theme.on, mix(theme.strong, "#ffffff", 0.14)));

describe("themeFromPixels", () => {
  it("keeps text readable on the ticket and its tiles for any banner colour", () => {
    for (let r = 0; r <= 255; r += 51) for (let g = 0; g <= 255; g += 51) for (let b = 0; b <= 255; b += 51) {
      const theme = themeFromPixels(fill(r, g, b));
      if (theme) expect(readable(theme), `rgb(${r},${g},${b})`).toBeGreaterThanOrEqual(4.5);
    }
    expect(readable(DEFAULT_DEAL_THEME)).toBeGreaterThanOrEqual(4.5);
  });

  it("keeps a yellow banner bright with dark text, and turns a pale blue one deep with white text", () => {
    expect(contrast(themeFromPixels(fill(255, 176, 0))?.strong ?? "#000000", "#000000")).toBeGreaterThan(9);
    expect(themeFromPixels(fill(190, 232, 240))?.on).toBe("#ffffff");
  });

  it("mixes neighbouring hues, also around red where hue 360 meets 0", () => {
    const half = (a: number[], b: number[]) => Uint8Array.from(Array.from({ length: 400 }, (_, i) => (i % 2 ? a : b)).flat());
    expect(themeFromPixels(half([255, 230, 0], [255, 150, 0]))?.strong).toMatch(/^#ff[b-c]/);
    const [r, g, b] = [1, 3, 5].map((at) => parseInt((themeFromPixels(half([230, 0, 20], [230, 20, 0]))?.strong ?? "").slice(at, at + 2), 16));
    expect(r).toBeGreaterThan(4 * Math.max(g, b));
  });

  it("gives nothing for a grey, black or empty picture", () => {
    for (const pixels of [fill(128, 128, 128), fill(0, 0, 0), fill(255, 255, 255), new Uint8Array()]) expect(themeFromPixels(pixels)).toBeNull();
  });
});
