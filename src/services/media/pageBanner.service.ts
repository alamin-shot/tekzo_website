import { unstable_cache } from "next/cache";
import { STANDARD_BANNER } from "@/data/ReuseableComponent/banner.data";
import { mediaUrl } from "@/helpers/media";
import { errMessage } from "@/lib/json";

/** A slow image server must not hold up the page. */
const TIMEOUT_MS = 3000;
/** A missing picture is looked for again after this many seconds. */
const RECHECK_SECONDS = 300;

const exists = unstable_cache(
  async (url: string): Promise<boolean> => (await fetch(url, { method: "HEAD", cache: "no-store", signal: AbortSignal.timeout(TIMEOUT_MS) })).ok,
  ["page-banner-exists-v1"],
  { revalidate: RECHECK_SECONDS },
);

/**
 * The banner staff chose in the POS, or the standard one when there is none or its
 * file is missing. A new upload shows by itself. Server only.
 */
export async function getPageBanner(value: unknown): Promise<string> {
  const url = mediaUrl(value);
  if (!url) return STANDARD_BANNER;
  if (!url.startsWith("http")) return url;
  try {
    return (await exists(url)) ? url : STANDARD_BANNER;
  } catch (err) {
    console.error(`Banner check error [${url}]:`, errMessage(err));
    return STANDARD_BANNER;
  }
}
