import { lengthStrict, fieldsOf } from "@/lib/json";

// `listing.images.length > 0` (throws without images; `>` converts to a number)
export const hasImages = (listing: unknown): boolean => Number(lengthStrict(fieldsOf(listing).images)) > 0;
