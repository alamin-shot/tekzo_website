import { lengthStrict, rec } from "@/lib/json";
import { str } from "@/lib/render";

// `images.length` (throws for a missing list, as before); `% length` / `>` convert to a number
export const countOf = (images: unknown): number => Number(lengthStrict(images));

// `img?.image || img` — an `{ image }` object or a URL string
export const srcOf = (img: unknown): string => str(rec(img)?.image || img) ?? "";
