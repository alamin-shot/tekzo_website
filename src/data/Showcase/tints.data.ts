import type { TintName } from "@/types/components/Showcase/showcase.types";

/** Tints that suit a coloured product, by the hue its range ends at. The second is for a neighbour with the same colour. */
export const HUE_TINTS: { upTo: number; tints: [TintName, TintName] }[] = [
  { upTo: 12, tints: ["rose", "peach"] },
  { upTo: 34, tints: ["peach", "sun"] },
  { upTo: 68, tints: ["sun", "cream"] },
  { upTo: 165, tints: ["mint", "aqua"] },
  { upTo: 215, tints: ["aqua", "indigo"] },
  { upTo: 262, tints: ["indigo", "lilac"] },
  { upTo: 315, tints: ["lilac", "indigo"] },
  { upTo: 360, tints: ["rose", "lilac"] },
];

/** For black, grey and white products, and photos that aren't read yet: any of these suits them. */
export const PLAIN_TINTS: TintName[] = ["mint", "aqua", "cream", "slate", "lilac"];

/** Below this saturation a product counts as black, grey or white. */
export const MIN_SATURATION = 0.11;
