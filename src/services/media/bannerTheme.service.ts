import { unstable_cache } from "next/cache";
import sharp from "sharp";
import type { DealTheme } from "@/types/components/FlashSale/deals.types";
import { DEFAULT_DEAL_THEME } from "@/data/FlashSale/dealTheme.data";
import { themeFromPixels } from "@/helpers/FlashSale/bannerTheme.helpers";
import { mediaUrl } from "@/helpers/media";
import { errMessage } from "@/lib/json";

// Server only: `sharp` can't run in the browser, so never export this from
// services/api/index.ts (client components import that file).

/** The whole banner, squeezed into a small square. */
const SAMPLE = 64;
/** A slow image server must not hold up the page. */
const TIMEOUT_MS = 4000;

/** Read once per banner: a new upload has a new address. Raise the version when the colour rule changes. */
const readTheme = unstable_cache(
  async (url: string): Promise<DealTheme | null> => {
    const response = await fetch(url, { cache: "no-store", signal: AbortSignal.timeout(TIMEOUT_MS) });
    if (!response.ok) throw new Error(`HTTP ${response.status}`);
    const pixels = await sharp(await response.arrayBuffer()).resize(SAMPLE, SAMPLE, { fit: "fill" }).flatten({ background: "#ffffff" }).toColourspace("srgb").raw().toBuffer();
    return themeFromPixels(pixels);
  },
  ["deal-banner-theme-v3"],
  { revalidate: false },
);

/** Section colours taken from a deal's banner; TEKZO teal when that isn't possible. */
export async function getBannerTheme(banner: string | null): Promise<DealTheme> {
  const url = mediaUrl(banner);
  if (!url?.startsWith("http")) return DEFAULT_DEAL_THEME;
  try {
    return (await readTheme(url)) ?? DEFAULT_DEAL_THEME;
  } catch (err) {
    console.error(`Banner colour error [${url}]:`, errMessage(err));
    return DEFAULT_DEAL_THEME;
  }
}
