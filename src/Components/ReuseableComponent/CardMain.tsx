"use client";

import { isStockOut, isUpcomingFlag } from "@/utils/stock";
import Image from "next/image";
import { MdArrowForwardIos } from "react-icons/md";
import { ShoppingBag } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import dynamic from "next/dynamic";
import { useRouter } from "next/navigation";
import type { CardMainProps } from "@/types/props/catalog";
import { useCompareActions } from "@/context/CompareContext";
import { localeOpt, rec, requireString } from "@/lib/json";
import { nodeOf, str } from "@/lib/render";
import PreFetchLink from "./CustomUIComponent/PreFetchLink";
import { mediaSrc } from "@/lib/media";

// framer-motion + the modal UI only ship once the user actually opens it,
// instead of bloating every listing page's initial JS bundle.
const CartModal = dynamic(() => import("./CartModal"), { ssr: false });

// One height for the whole button row (pill + round action) at every breakpoint.
const ROW_HEIGHT = "h-8 lg:h-11 xl:h-13 2xl:h-14";
const PILL_OUTER = `${ROW_HEIGHT} flex-1 min-w-0 block rounded-full overflow-hidden p-px xl:p-[1.5px]`;
const PILL_INNER = "h-full bg-white rounded-full flex items-center justify-center gap-1 lg:gap-2 px-2 text-[11px] lg:text-sm 2xl:text-lg font-semibold whitespace-nowrap";
const GRADIENT_TEXT = "bg-linear-to-r from-secondary to-primary bg-clip-text text-transparent truncate";
const PILL_ARROW = "text-primary shrink-0";

const CardMain = ({
  name,
  category,
  badge,
  currentPrice: rawCurrentPrice,
  originalPrice: rawOriginalPrice,
  discountPercentage,
  preOrderPrice: preOrderPriceProp,
  isPreOrder: isPreOrderProp,
  isUpcoming: isUpcomingProp,
  image,
  isStock,
  productData,
  link,
  from,
  quantity,
  brandName,
  brandLink,
  categoryLink,
  fromCategory,
  categoryName,
  offerLink,
  offerName,
  categoryPageLink,
  categoryPageName,
  product,
  priceRange,
  // Some pages (e.g. categories) have no h2 between their h1 and this card
  // grid, so the product name needs to render one level up to keep headings
  // sequential — see SingleCategory.jsx's h1 -> CardMain h3 skip.
  titleAs: TitleTag = "h3",
}: CardMainProps) => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [hasOpenedCart, setHasOpenedCart] = useState(false);
  const [imageLoaded, setImageLoaded] = useState(false);
  const [isComparing, setIsComparing] = useState(false);
  const imageRef = useRef<HTMLImageElement>(null);
  const router = useRouter();
  const { addToCompare } = useCompareActions();
  const p = rec(product);
  const pd = rec(productData);

  // /compare renders specifications/variants/images, which listing data
  // lacks — fetch the full product first (same endpoint the compare page uses).
  const handleCompare = async () => {
    if (isComparing) return;
    setIsComparing(true);
    let details: unknown = null;
    try {
      if (link) {
        const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/product/${link}`);
        if (res.ok) {
          const body: unknown = await res.json();
          details = rec(body)?.data ?? null;
        }
      }
    } catch (err) {
      console.error("Compare fetch failed:", err);
    }
    try {
      const toCompare = details || product || productData;
      if (toCompare) {
        addToCompare(toCompare);
        router.push("/compare");
      }
    } finally {
      setIsComparing(false);
    }
  };

  // Buy button: opens the existing CartModal.
  const openCartModal = () => setIsModalOpen(true);

  if (isModalOpen && !hasOpenedCart) {
    setHasOpenedCart(true);
  }

  // A cached image can finish loading before React attaches the onLoad
  // listener below, so that event never fires — check .complete as a fallback.
  useEffect(() => {
    if (imageRef.current?.complete) {
      setImageLoaded(true);
    }
  }, [image]);

  const currentPrice = Math.trunc(Number(rawCurrentPrice) || 0);
  const originalPrice = Math.trunc(Number(rawOriginalPrice) || 0);

  const rawIsPreOrder = isPreOrderProp !== undefined ? isPreOrderProp : (p?.is_prebook ?? pd?.is_prebook);

  const isPreOrder = rawIsPreOrder === true || rawIsPreOrder === 1 || rawIsPreOrder === "1" || rawIsPreOrder === "true";

  const rawPreOrderPrice = preOrderPriceProp !== undefined && preOrderPriceProp !== null ? preOrderPriceProp : (p?.booking_amount ?? pd?.booking_amount);

  const hasPreOrderPrice = rawPreOrderPrice !== undefined && rawPreOrderPrice !== null && rawPreOrderPrice !== "" && !isNaN(Number(rawPreOrderPrice)) && Number(rawPreOrderPrice) > 0;

  const preOrderPrice = hasPreOrderPrice ? Math.trunc(Number(rawPreOrderPrice)) : 0;

  const showPreOrderPrice = isPreOrder === true && hasPreOrderPrice;

  // Coming soon: price is the expected price (no discount); never "Stock Out".
  const isUpcoming = isUpcomingFlag(isUpcomingProp !== undefined ? isUpcomingProp : (p?.is_upcoming ?? pd?.is_upcoming));

  // Same rule as the PDP (utils/stock). A card with no stock data at all keeps "Buy".
  const stockFlag = isStock ?? p?.is_stock ?? pd?.is_stock;
  const cardStockOut = stockFlag !== undefined && stockFlag !== null && isStockOut(stockFlag, isPreOrder);

  const calculateDiscount = (original: number, current: number) => {
    if (!original || !current || original <= current) return null;

    const discount = ((original - current) / original) * 100;

    return discount.toFixed(2);
  };

  const discountPercentageCalc = calculateDiscount(originalPrice, currentPrice);

  const showCoupon = !(from === "preOwned" || badge);

  // `a && b && <el/>` renders a falsy a/b itself (e.g. 0) — kept via nodeOf.
  const categoryPageCond = from === "categories" && categoryPageLink;
  const categoryCond = category && from !== "preOwned";
  const couponCond = showCoupon && p?.coupon;
  const originalPriceCond = !isUpcoming && !showPreOrderPrice && originalPrice && discountPercentage;
  const discountCond = !isUpcoming && !showPreOrderPrice && discountPercentage;
  // Upcoming products get a "Coming Soon" badge unless the listing already sent one.
  const shownBadge = badge || (isUpcoming && from !== "preOwned" ? "Coming Soon" : null);
  // Buy button label: an upcoming product reads "Coming Soon" (disabled) or "Pre-book".
  const buyLabel = cardStockOut ? (isUpcoming ? "Coming Soon" : "Stock Out") : isUpcoming && isPreOrder ? "Pre-book" : "Buy";
  const brand = rec(p?.brand);
  // `disabled` on the pre-owned link renders `disabled=""` on the <a>, as
  // before. It isn't a typed <a> prop, so it is passed through a spread.
  const preOwnedLinkAttrs = { disabled: !isStock };

  // The notch holds the card's label link; its left span is a concave corner (a quarter circle cut from the body colour) so it curves into the white panel.
  // The notch holds the card's label link; the row under the image only shows when it has something.
  const hasLabel = Boolean(fromCategory || from === "offer" || categoryPageCond || brandLink || categoryCond);
  const hasStripContent = Boolean(shownBadge || couponCond || (from === "preOwned" && quantity !== undefined));
  const warrantyBadge = "w-11 lg:w-[72px] 2xl:w-[88px] absolute top-2 right-2 lg:top-3 lg:right-3 z-10";
  const productHref = `/${from === "preOwned" ? "used-device" : "product"}/${link}`;

  return (
    <div className="group flex flex-col overflow-hidden rounded-2xl xl:rounded-3xl bg-[#F4F5F6] border border-gray-200/80 shadow-[0_1px_2px_rgba(15,23,42,0.04)] transition-shadow duration-300 hover:shadow-[0_12px_32px_rgba(15,23,42,0.1)]">
      {/* Image panel (white): points, warranty, gift/offer/TEKZO Care sit on it; the label notch cuts into its corner */}
      <div className="relative bg-white rounded-t-2xl xl:rounded-t-3xl">
        {p?.official_warranty ? (
          <Image src={"/official-logoo.webp"} alt="warranty logo" width={120} height={39} priority={false} className={warrantyBadge} />
        ) : (
          nodeOf(p?.official_warranty)
        )}
        {p?.is_unofficial ? (
          <Image src={"/unofficial-iconn.webp"} alt="warranty logo" width={120} height={39} priority={false} className={warrantyBadge} />
        ) : (
          nodeOf(p?.is_unofficial)
        )}
        {p?.is_chinese ? <Image src={"/Chinese.svg"} alt="warranty logo" width={120} height={45} priority={false} className={warrantyBadge} /> : nodeOf(p?.is_chinese)}
        {p?.is_refurbished ? (
          <Image src={"/Refurbish.webp"} alt="warranty logo" width={120} height={39} priority={false} className={warrantyBadge} />
        ) : (
          nodeOf(p?.is_refurbished)
        )}

        {p?.purchase_point ? (
          <div className="absolute top-2 left-2 lg:top-3 lg:left-3 z-10 flex items-center gap-0.5 lg:gap-1 rounded-full bg-[#F4F5F6] pl-1 pr-1.5 lg:pl-1.5 lg:pr-2.5 py-0.5 lg:py-1">
            <Image src={"/pointCardLogo.svg"} alt="warranty logo" width={24} height={27} priority={false} className="w-2.5 lg:w-4 2xl:w-5" />
            <div className="leading-tight">
              <p className="text-[6px] lg:text-[10px] 2xl:text-[11px] text-gray-500">Get</p>
              <p className="text-[6px] lg:text-[11px] 2xl:text-[12px] text-gray-800 font-semibold">{nodeOf(p?.purchase_point)} Points</p>
            </div>
          </div>
        ) : (
          nodeOf(p?.purchase_point)
        )}

        <div className="relative w-full aspect-square overflow-hidden flex items-center">
          {!imageLoaded && <div className="skeleton absolute inset-0 rounded-none" />}
          <PreFetchLink prefetch={false} href={productHref} className={`relative w-full flex items-center justify-center ${from === "preOwned" ? "" : "p-4 pb-9 lg:p-6 lg:pb-14"}`}>
            <Image
              ref={imageRef}
              src={mediaSrc(image)}
              alt={str(name) ?? ""}
              width={800}
              height={600}
              priority={false}
              quality={90}
              sizes="(max-width: 768px) 50vw, (max-width: 1280px) 25vw, 20vw"
              onLoad={() => setImageLoaded(true)}
              className={`${from === "preOwned" ? "w-full" : "w-[88%] xl:w-[74%]"} h-auto object-contain transition-[scale,opacity] duration-300 ease-in-out group-hover:scale-105 ${imageLoaded ? "opacity-100" : "opacity-0"}`}
            />
          </PreFetchLink>
        </div>

        {/* bottom-left: gift pill, then the TEKZO Care and offer stamps */}
        {p?.gift || p?.is_offer || p?.is_care ? (
          <div className="absolute bottom-2 left-2 lg:bottom-3 lg:left-3 z-10 flex flex-col items-start gap-1">
            {p?.gift ? (
              <span className="rounded-full bg-secondary text-white text-[7px] lg:text-[10px] 2xl:text-[11px] font-semibold px-2 lg:px-3 py-0.5 lg:py-1 tracking-wide uppercase">With Amazing Gift</span>
            ) : (
              nodeOf(p?.gift)
            )}
            <div className="flex items-center gap-1 lg:gap-1.5">
              {p?.is_care ? (
                <PreFetchLink prefetch={false} href={"/tekzo-care"}>
                  <Image src={"/product-details/tekzo-care.webp"} alt="warranty logo" width={160} height={52} priority={false} style={{ height: "auto" }} className="w-12 lg:w-[78px] 2xl:w-[92px] h-auto" />
                </PreFetchLink>
              ) : (
                nodeOf(p?.is_care)
              )}
              {p?.is_offer ? (
                <PreFetchLink prefetch={false} href={"/shop/offer"}>
                  <Image src={"/Offer.svg"} alt="warranty logo" width={80} height={55} priority={false} style={{ height: "auto" }} className="w-7 sm:w-8 lg:w-[46px] 2xl:w-[58px] h-auto" />
                </PreFetchLink>
              ) : (
                nodeOf(p?.is_offer)
              )}
            </div>
          </div>
        ) : null}

        {/* bottom-right: the card's label (category, or brand/offer name on those pages) in a notch curved into the image panel */}
        {hasLabel ? (
          <div className="absolute -bottom-px right-0 z-10 max-w-[55%] rounded-tl-2xl lg:rounded-tl-3xl bg-[#F4F5F6] pl-2.5 pr-2 pt-1.5 pb-1 lg:pl-4 lg:pr-4 lg:pt-2.5 lg:pb-1.5 text-[10px] lg:text-xs xl:text-sm font-medium text-[#0b666b]">
            <span aria-hidden className="pointer-events-none bg-[radial-gradient(circle_at_0_0,transparent_70.5%,#F4F5F6_71%)] absolute bottom-px right-full size-3 lg:size-5" />
            {/* truncate here, not on the notch: its overflow:hidden would clip the corner spans */}
            <span className="block truncate">
            {fromCategory ? (
              <PreFetchLink prefetch={false} href={`/brands/${requireString(categoryLink).toLowerCase()}`} className="capitalize hover:text-primary">
                {nodeOf(categoryName)}
              </PreFetchLink>
            ) : (
              nodeOf(fromCategory)
            )}
            {from === "offer" && (
              <PreFetchLink prefetch={false} href={`/brands/${requireString(offerLink).toLowerCase()}`} className="capitalize hover:text-primary">
                {nodeOf(offerName)}
              </PreFetchLink>
            )}
            {categoryPageCond ? (
              <PreFetchLink prefetch={false} href={`/brands/${categoryPageLink}`} className="capitalize hover:text-primary">
                {nodeOf(categoryPageName)}
              </PreFetchLink>
            ) : (
              nodeOf(categoryPageCond)
            )}
            {brandLink ? (
              <PreFetchLink prefetch={false} href={`/categories/${requireString(brandLink).toLowerCase()}`} className="capitalize hover:text-primary">
                {nodeOf(brandName)}
              </PreFetchLink>
            ) : (
              nodeOf(brandLink)
            )}
            {categoryCond ? (
              <PreFetchLink prefetch={false} href={`/categories/${categoryLink}`} className={`capitalize hover:text-primary ${from === "flashSale" ? "whitespace-nowrap" : ""}`}>
                {nodeOf(category)}
              </PreFetchLink>
            ) : (
              nodeOf(categoryCond)
            )}
            </span>
          </div>
        ) : null}
      </div>

      {/* Badge, pre-owned brand + quantity, coupon */}
      {hasStripContent ? (
        <div className="flex justify-between items-center gap-2 px-2 lg:px-4 pt-2 lg:pt-3 text-[10px] lg:text-xs xl:text-sm text-[#0b666b] min-w-0">
          {shownBadge ? <span className="bg-primary text-white text-[8px] lg:text-xs px-2 py-px rounded-full">{nodeOf(shownBadge)}</span> : nodeOf(shownBadge)}

          {from === "preOwned" && quantity !== undefined && (
            <div className="flex justify-between items-center w-full">
              <PreFetchLink prefetch={false} href={`/used-device?brand=${brand?.slug}`} className="capitalize hover:text-primary cursor-pointer">
                {nodeOf(brand?.name)}
              </PreFetchLink>
              {/* /pre-owneds counts available units only: 0 means sold out */}
              {Number(quantity) > 0 ? (
                <div className="">
                  Quantity: <span className="font-semibold">{nodeOf(quantity)}</span>
                </div>
              ) : (
                <span className="text-[10px] lg:text-xs font-semibold text-[#E06D53] bg-[#E06D53]/10 px-2 py-0.5 rounded-full">Sold out</span>
              )}
            </div>
          )}

          {couponCond ? (
            <span className={`bg-gray-800 text-white px-2 py-0.5 lg:py-1 rounded-full ${from === "flashSale" ? "text-[6px] lg:text-xs whitespace-nowrap" : "text-[8px] lg:text-xs"}`}>
              Coupon: Get {nodeOf(rec(p?.coupon)?.amount)} OFF
            </span>
          ) : (
            nodeOf(couponCond)
          )}
        </div>
      ) : null}

      {/* Card content */}
      <div className={`px-2 lg:px-4 ${hasStripContent ? "pt-1.5 lg:pt-2" : "pt-2.5 lg:pt-4"} pb-2 lg:pb-4 text-gray-700 relative flex flex-col flex-1`}>
        <PreFetchLink prefetch={false} className="cursor-pointer flex flex-col flex-1" href={productHref}>
          {/* margin, not padding: padding inside a line-clamp box shows the top of the hidden 3rd line */}
          <TitleTag className="text-xs lg:text-base xl:text-lg font-medium text-gray-800 line-clamp-2 mb-1.5 lg:mb-3">{nodeOf(name)}</TitleTag>

          {from === "preOwned" && <div className="text-xs md:text-sm text-primary pb-1 lg:pb-2 ">Starting Price</div>}
          <div className="flex items-center justify-between gap-1 mt-auto">
            <div className="flex items-baseline gap-1 lg:gap-2 2xl:gap-3 min-w-0">
              {from === "preOwned" ? (
                <span className="font-bold text-gray-900 text-sm lg:text-lg xl:text-2xl whitespace-nowrap">
                  ৳ {localeOpt(rec(priceRange)?.min)} - ৳ {localeOpt(rec(priceRange)?.max)}
                </span>
              ) : isUpcoming && currentPrice > 0 ? (
                <span className="flex flex-col min-w-0">
                  <span className="font-bold text-gray-900 text-sm lg:text-xl 2xl:text-2xl whitespace-nowrap">
                    ৳ {currentPrice.toLocaleString()} <span className="expected-tag text-[9px] lg:text-xs 2xl:text-sm">Expected</span>
                  </span>
                  {showPreOrderPrice && (
                    <span className="text-[10px] lg:text-sm 2xl:text-base font-medium text-primary whitespace-nowrap">Book for ৳ {preOrderPrice.toLocaleString()}</span>
                  )}
                </span>
              ) : showPreOrderPrice ? (
                <span className="font-bold text-gray-900 text-sm lg:text-xl 2xl:text-2xl whitespace-nowrap">
                  ৳ {preOrderPrice?.toLocaleString()} <span className="text-[10px] lg:text-xs 2xl:text-sm font-normal text-gray-600">(Booking Money) </span>
                </span>
              ) : (
                currentPrice > 0 ? (
                  <span className="font-bold text-gray-900 text-sm lg:text-xl 2xl:text-2xl whitespace-nowrap">৳ {currentPrice.toLocaleString()}</span>
                ) : (
                  // A product without a price yet showed "৳ 0"
                  <span className="font-semibold text-xs lg:text-base text-gray-500 whitespace-nowrap">Price coming soon</span>
                )
              )}

              {/* AUDIT_NOTES N16 fixed: a 0 original price no longer renders a stray "0" */}
              {originalPriceCond ? (
                <span className="text-gray-400 line-through text-[8px] lg:text-sm 2xl:text-base font-normal whitespace-nowrap">৳ {originalPrice?.toLocaleString()}</span>
              ) : null}
            </div>
            {discountCond ? (
              <span className="shrink-0 bg-primary/10 text-primary px-1.5 md:px-2.5 py-0.5 md:py-1 rounded-full text-[8px] md:text-xs font-semibold whitespace-nowrap">{discountPercentageCalc}% OFF</span>
            ) : (
              nodeOf(discountCond)
            )}
          </div>
        </PreFetchLink>

        <div className="h-2 lg:h-3.5 xl:h-4 mt-auto"></div>
        {/* Button row: pill + round action share one fixed height so every card lines up */}
        <div className="flex items-center gap-1.5 lg:gap-2.5">
          {from === "preOwned" ? (
            /* Pre-owned: navigate to detail page */
            <PreFetchLink
              prefetch={false}
              href={isStock ? `/used-device/${link}` : "#"}
              {...preOwnedLinkAttrs}
              className={`${PILL_OUTER} ${isStock ? "gradient cursor-pointer" : "bg-gray-300 cursor-not-allowed"}`}
            >
              <div className={PILL_INNER}>
                <span className={isStock ? GRADIENT_TEXT : "text-gray-500"}>{isStock ? "View all Products" : "Out of Stock"}</span>
                {isStock ? <MdArrowForwardIos className={PILL_ARROW} /> : nodeOf(isStock)}
              </div>
            </PreFetchLink>
          ) : isPreOrder ? (
            /* Pre-order product: link to product details */
            <PreFetchLink prefetch={false} href={`/product/${link}`} className={`${PILL_OUTER} gradient cursor-pointer`}>
              <div className={PILL_INNER}>
                <span className={GRADIENT_TEXT}>Pre Order</span>
                <MdArrowForwardIos className={PILL_ARROW} />
              </div>
            </PreFetchLink>
          ) : (
            /* Standard product: add to compare, then go to /compare */
            <button type="button" onClick={handleCompare} disabled={isComparing} className={`${PILL_OUTER} gradient cursor-pointer`}>
              <div className={PILL_INNER}>
                {/* Short label on narrow cards (mobile), full label from lg up */}
                <span className={GRADIENT_TEXT}>
                  {isComparing ? (
                    "Adding..."
                  ) : (
                    <>
                      <span className="hidden lg:inline">Add to </span>Compare
                    </>
                  )}
                </span>
                <MdArrowForwardIos className={PILL_ARROW} />
              </div>
            </button>
          )}

          {/* Buy action: solid gradient pill = primary action; opens the cart modal. Used-device model cards show only "View all Products". */}
          {from !== "preOwned" && (
          <button
            type="button"
            onClick={cardStockOut ? undefined : openCartModal}
            disabled={cardStockOut}
            aria-disabled={cardStockOut}
            aria-label={cardStockOut ? `${String(name)} is ${isUpcoming ? "coming soon" : "stock out"}` : `${buyLabel} ${String(name)}`}
            className={`${ROW_HEIGHT} shrink-0 rounded-full flex items-center justify-center gap-1.5 lg:gap-2 text-xs lg:text-base 2xl:text-lg font-semibold whitespace-nowrap ${cardStockOut ? "px-3 lg:px-5 xl:px-6 bg-gray-300 text-gray-600 cursor-not-allowed" : "px-4 lg:px-7 xl:px-9 text-white gradient cursor-pointer shadow-sm hover:brightness-110 hover:shadow-md"}`}
          >
            <span>{buyLabel}</span>
            {!cardStockOut && <ShoppingBag className="size-3.5 lg:size-5 2xl:size-6" strokeWidth={2.25} />}
          </button>
          )}
        </div>
      </div>
      {hasOpenedCart && <CartModal isModalOpen={isModalOpen} setIsModalOpen={setIsModalOpen} name={name} currentPrice={currentPrice} image={image} slug={link} />}
    </div>
  );
};

export default CardMain;
