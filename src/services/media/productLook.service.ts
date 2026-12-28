import { unstable_cache } from "next/cache";
import { after } from "next/server";
import sharp from "sharp";
import { UNREAD_PHOTO, WHOLE_PHOTO } from "@/data/Shop/Offer/offerStage.data";
import { photoShape } from "@/helpers/Shop/Offer/photoShape.helpers";
import { photoColour } from "@/helpers/Showcase/tint.helpers";
import { errMessage } from "@/lib/json";
import type { ProductLook } from "@/types/components/Showcase/showcase.types";

// Server only, like productPhoto.service.ts: never export this from services/api/index.ts.

/** Small enough to be quick, large enough to find the edges within 1%. */
const SAMPLE = 128;
const TIMEOUT_MS = 4000;
/** The longest a visitor waits for photos nobody has read yet. */
const PATIENCE_MS = 350;

const UNREAD: ProductLook = { shape: UNREAD_PHOTO, colour: null };

/** Read once per photo: a new upload has a new address. */
const readLook = unstable_cache(
  async (url: string): Promise<ProductLook> => {
    const response = await fetch(url, { cache: "no-store", signal: AbortSignal.timeout(TIMEOUT_MS) });
    if (!response.ok) throw new Error(`HTTP ${response.status}`);
    const { data, info } = await sharp(await response.arrayBuffer())
      .resize(SAMPLE, SAMPLE, { fit: "inside" }).ensureAlpha().toColourspace("srgb").raw().toBuffer({ resolveWithObject: true });
    const shape = photoShape(data, info.width, info.height);
    // The background of a photo that has one would win from the product
    return { shape, colour: shape.cutout ? photoColour(data) : null };
  },
  ["product-look-v1"],
  { revalidate: false },
);

async function lookAt(url: string): Promise<ProductLook> {
  if (!url.startsWith("http")) return { shape: WHOLE_PHOTO, colour: null };
  try {
    return await readLook(url);
  } catch (err) {
    console.error(`Product photo error [${url}]:`, errMessage(err));
    return UNREAD;
  }
}

/**
 * Where each product sits in its photo, and its colour. Photos that take too long
 * are shown as they are; they are read after the response, for the next visitor.
 */
export async function getProductLooks(urls: string[]): Promise<ProductLook[]> {
  const looks = urls.map(lookAt);
  after(() => Promise.all(looks).then(() => undefined));
  let timer: ReturnType<typeof setTimeout> | undefined;
  const late = new Promise<ProductLook>((resolve) => {
    timer = setTimeout(() => resolve(UNREAD), PATIENCE_MS);
  });
  try {
    return await Promise.all(looks.map((look) => Promise.race([look, late])));
  } finally {
    clearTimeout(timer);
  }
}
