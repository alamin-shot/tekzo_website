import { unstable_cache } from "next/cache";
import sharp from "sharp";
import type { PhotoShape } from "@/types/components/Shop/Offer/offerStage.types";
import { UNREAD_PHOTO, WHOLE_PHOTO } from "@/data/Shop/Offer/offerStage.data";
import { photoShape } from "@/helpers/Shop/Offer/photoShape.helpers";
import { errMessage } from "@/lib/json";

// Server only, like bannerTheme.service.ts: never export this from services/api/index.ts.

/** Small enough to be quick, large enough to find the edges within 1%. */
const SAMPLE = 128;
/** A slow image server must not hold up the page. */
const TIMEOUT_MS = 4000;

/** Measured once per photo: a new upload has a new address. */
const readShape = unstable_cache(
  async (url: string): Promise<PhotoShape> => {
    const response = await fetch(url, { cache: "no-store", signal: AbortSignal.timeout(TIMEOUT_MS) });
    if (!response.ok) throw new Error(`HTTP ${response.status}`);
    const { data, info } = await sharp(await response.arrayBuffer())
      .resize(SAMPLE, SAMPLE, { fit: "inside" }).ensureAlpha().toColourspace("srgb").raw().toBuffer({ resolveWithObject: true });
    return photoShape(data, info.width, info.height);
  },
  ["offer-photo-shape-v1"],
  { revalidate: false },
);

/** Where the product sits in its photo; the photo as it is when that can't be measured. */
export async function getPhotoShape(url: string): Promise<PhotoShape> {
  if (!url.startsWith("http")) return WHOLE_PHOTO;
  try {
    return await readShape(url);
  } catch (err) {
    console.error(`Product photo error [${url}]:`, errMessage(err));
    return UNREAD_PHOTO;
  }
}
