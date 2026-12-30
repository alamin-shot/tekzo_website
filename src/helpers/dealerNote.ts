import { AUTHORISED_BRAND } from "@/data/SEO/authorisedBrand.data";

/** " TEKZO is an authorised Voltme dealer." for that brand; nothing for the others. */
export const dealerNote = (brandName: unknown): string =>
  String(brandName ?? "").trim().toLowerCase() === AUTHORISED_BRAND.toLowerCase() ? ` TEKZO is an authorised ${AUTHORISED_BRAND} dealer.` : "";
