import type { StageOffer } from "@/types/components/Shop/Offer/offerStage.types";
import { filterList, isList, rec } from "@/lib/json";
import { byEnd, isRunning, maxDiscountPercent, toDeal } from "@/helpers/FlashSale/deals.helpers";
import { stageProducts } from "@/helpers/Shop/Offer/offerStage.helpers";
import { getOfferProducts } from "@/services/api/offers/offerProducts";
import { getBannerTheme } from "@/services/media/bannerTheme.service";
import { getPhotoShape } from "@/services/media/productPhoto.service";

/**
 * The running offers of an /offers answer, ready for the stage on /shop/offer:
 * soonest ending first, each with its colours and its best products.
 * Server only (reads pictures), so import it from this file.
 */
export async function getOfferStage(offers: unknown): Promise<StageOffer[]> {
  const now = Date.now();
  const running = filterList(isList(offers) ? offers : [], (offer) => Boolean(rec(offer)?.slug))
    .map((offer) => toDeal(offer, []))
    .filter((deal) => isRunning(deal, now))
    .sort(byEnd);

  return Promise.all(running.map(async ({ slug, title, banner, startAt, endAt }) => {
    const [all, theme] = await Promise.all([getOfferProducts(slug), getBannerTheme(banner)]);
    const products = await Promise.all(stageProducts(all).map(async (product) => ({ ...product, shape: await getPhotoShape(product.photo) })));
    return { slug, title, banner, startAt, endAt, theme, products, href: `/shop/offer/${slug}`, count: all.length, maxPercent: maxDiscountPercent(all) };
  }));
}
