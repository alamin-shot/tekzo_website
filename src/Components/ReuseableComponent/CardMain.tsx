"use client";

import { isInStockFlag, isStockOut } from "@/utils/stock";
import Image from "next/image";
import { Eye, GitCompareArrows, Heart, ShoppingBag } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import dynamic from "next/dynamic";
import { useRouter } from "next/navigation";
import type { CardMainProps } from "@/types/props/catalog";
import { useCompareActions } from "@/context/CompareContext";
import { localeOpt, rec, requireString } from "@/lib/json";
import { taka } from "@/lib/money";
import { nodeOf, str } from "@/lib/render";
import PreFetchLink from "./CustomUIComponent/PreFetchLink";
import { fireWishlistAdded } from "@/context/CounterContext";
import { getAuthUser } from "@/utils/getAuthUser";
import clientFetchAPI from "@/utils/clientFetchAPI";
import { pushDataLayer } from "@/tracking/dataLayer";

// framer-motion + the modal UI only ship once the user actually opens it,
// instead of bloating every listing page's initial JS bundle.
const CartModal = dynamic(() => import("./CartModal"), { ssr: false });

// One height for the action row at every breakpoint so every card lines up.
const ROW_HEIGHT = "h-9 lg:h-11 2xl:h-12";
// Round icon buttons in the image notch (wishlist, compare) and the row (view).
const ICON_BUTTON =
  "inline-flex items-center justify-center rounded-full bg-white text-gray-700 border border-gray-200 transition-colors hover:text-secondary hover:border-secondary disabled:opacity-60 cursor-pointer";
const WARRANTY_BADGE = "w-10 lg:w-[64px] 2xl:w-[76px] absolute top-2 right-2 lg:top-3 lg:right-3 z-10";

const CardMain = ({
  name,
  category,
  badge,
  currentPrice: rawCurrentPrice,
  originalPrice: rawOriginalPrice,
  discountPercentage,
  preOrderPrice: preOrderPriceProp,
  isPreOrder: isPreOrderProp,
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

  // Listings carry no variant id, so (like compare) fetch the product and
  // save its default variant: the first in stock, else the first one.
  const [wishlistState, setWishlistState] = useState<"idle" | "saving" | "saved">("idle");
  const handleWishlist = async () => {
    if (wishlistState !== "idle") return;
    const user = await getAuthUser();
    if (!user) {
      router.push("/login");
      return;
    }
    setWishlistState("saving");
    try {
      const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/product/${link}`);
      const body: unknown = res.ok ? await res.json() : null;
      const variants = rec(rec(body)?.data)?.variants;
      const list = Array.isArray(variants) ? variants : [];
      const variant = rec(list.find((v) => isInStockFlag(rec(v)?.stock)) ?? list[0]);
      if (!variant?.id) throw new Error("No variant to save");
      await clientFetchAPI("/customer/wishlists", "POST", { variant_id: variant.id, quantity: 1 });
      pushDataLayer({
        event: "add_to_wishlist",
        ecommerce: {
          currency: "BDT",
          value: variant.regular_price || 0,
          items: [{ item_id: variant.id, item_name: name, quantity: 1, price: variant.regular_price || 0 }],
        },
      });
      fireWishlistAdded();
      setWishlistState("saved");
    } catch (err) {
      console.error("Wishlist error:", err);
      setWishlistState("idle");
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

  // Same rule as the PDP (utils/stock). A card with no stock data at all keeps "Buy".
  const stockFlag = isStock ?? p?.is_stock ?? pd?.is_stock;
  const cardStockOut = stockFlag !== undefined && stockFlag !== null && isStockOut(stockFlag, isPreOrder);

  const calculateDiscount = (original: number, current: number) => {
    if (!original || !current || original <= current) return null;

    // Whole percent ("56% OFF" reads faster than "56.31% OFF"); a discount
    // that rounds to 0 shows no badge.
    const discount = Math.round(((original - current) / original) * 100);

    return discount > 0 ? String(discount) : null;
  };

  const discountPercentageCalc = calculateDiscount(originalPrice, currentPrice);

  const showCoupon = !(from === "preOwned" || badge);

  // `a && b && <el/>` renders a falsy a/b itself (e.g. 0) — kept via nodeOf.
  const categoryPageCond = from === "categories" && categoryPageLink;
  const categoryCond = category && from !== "preOwned";
  const couponCond = showCoupon && p?.coupon;
  const originalPriceCond = !showPreOrderPrice && originalPrice && discountPercentage;
  const discountCond = !showPreOrderPrice && discountPercentage;
  const brand = rec(p?.brand);
  // `disabled` on the pre-owned link renders `disabled=""` on the <a>, as
  // before. It isn't a typed <a> prop, so it is passed through a spread.
  const preOwnedLinkAttrs = { disabled: !isStock };

  const productHref = `/${from === "preOwned" ? "used-device" : "product"}/${link}`;

  // One status pill on the image, most important first.
  const coupon = rec(p?.coupon);
  const status: { label: string; href?: string; tone: string } | null = badge
    ? { label: String(badge), tone: "bg-primary text-white" }
    : isPreOrder
      ? { label: "Pre-order", tone: "bg-amber-500 text-white" }
      : p?.gift
        ? { label: "Free gift", tone: "bg-primary text-white" }
        : showCoupon && coupon?.amount
          ? { label: `Coupon ${taka(coupon.amount)} off`, tone: "bg-gray-800 text-white" }
          : p?.is_offer
            ? { label: "Offer running", href: "/shop/offer", tone: "bg-secondary text-white" }
            : p?.is_care
              ? { label: "TEKZO Care", href: "/tekzo-care", tone: "bg-white text-secondary border border-secondary/30" }
              : null;
  const statusClass = `inline-flex items-center rounded-full px-2 lg:px-3 py-0.5 lg:py-1 text-[9px] lg:text-xs font-semibold whitespace-nowrap ${status?.tone ?? ""}`;

  const inStockLabel =
    from === "preOwned"
      ? isStock ? "In stock" : "Out of stock"
      : isPreOrder ? "Pre-order" : cardStockOut ? "Out of stock" : stockFlag === undefined || stockFlag === null ? "" : "In stock";
  const inStockTone = inStockLabel === "In stock" ? "text-emerald-600" : inStockLabel === "Pre-order" ? "text-amber-600" : "text-red-500";

  const ctaBase = `${ROW_HEIGHT} flex-1 min-w-0 inline-flex items-center justify-center gap-1.5 lg:gap-2 rounded-xl xl:rounded-2xl text-xs lg:text-sm 2xl:text-base font-semibold whitespace-nowrap transition-colors`;
  const ctaActive = `${ctaBase} border border-secondary/40 bg-white text-secondary hover:bg-secondary hover:text-white cursor-pointer`;
  const ctaDisabled = `${ctaBase} bg-gray-200 text-gray-500 cursor-not-allowed`;

  return (
    <div className="group flex flex-col overflow-hidden rounded-2xl xl:rounded-3xl bg-[#F3F2F7] transition-shadow duration-300 hover:shadow-[0_10px_30px_rgba(15,23,42,0.08)]">
      {/* Image panel */}
      <div className="relative bg-white">
        {/* top-left: discount */}
        {!showPreOrderPrice && discountCond && discountPercentageCalc ? (
          <span className="absolute top-2 left-2 lg:top-3 lg:left-3 z-10 rounded-full bg-primary px-2 lg:px-2.5 py-0.5 text-[10px] lg:text-xs font-semibold text-white">
            -{discountPercentageCalc}%
          </span>
        ) : null}

        {/* top-right: warranty badge */}
        {p?.official_warranty ? <Image src={"/official-logoo.webp"} alt="Official warranty" width={120} height={39} className={WARRANTY_BADGE} /> : null}
        {p?.is_unofficial ? <Image src={"/unofficial-iconn.webp"} alt="Unofficial warranty" width={120} height={39} className={WARRANTY_BADGE} /> : null}
        {p?.is_chinese ? <Image src={"/Chinese.svg"} alt="Chinese version" width={120} height={45} className={WARRANTY_BADGE} /> : null}
        {p?.is_refurbished ? <Image src={"/Refurbish.webp"} alt="Refurbished" width={120} height={39} className={WARRANTY_BADGE} /> : null}

        <PreFetchLink prefetch={false} href={productHref} className={`relative flex aspect-square w-full items-center justify-center overflow-hidden ${from === "preOwned" ? "" : "px-4 pt-7 pb-10 lg:px-6 lg:pt-10 lg:pb-14"}`}>
          {/* Used-device photos are real shots, not cut-outs: they fill the panel */}
          {!imageLoaded && <div className="skeleton absolute inset-0 rounded-none" />}
          <Image
            ref={imageRef}
            src={str(image) ?? ""}
            alt={str(name) ?? ""}
            width={800}
            height={600}
            priority={false}
            sizes="(max-width: 768px) 50vw, (max-width: 1280px) 25vw, 20vw"
            onLoad={() => setImageLoaded(true)}
            className={`${from === "preOwned" ? "w-full h-full object-cover" : "w-[88%] xl:w-[78%] h-auto max-h-full object-contain"} transition-[transform,opacity] duration-300 ease-in-out group-hover:scale-105 ${imageLoaded ? "opacity-100" : "opacity-0"}`}
          />
        </PreFetchLink>

        {/* bottom-left: one status pill */}
        {status ? (
          <div className="absolute bottom-2 left-2 lg:bottom-3 lg:left-3 z-10">
            {status.href ? (
              <PreFetchLink prefetch={false} href={status.href} className={statusClass}>
                {status.label}
              </PreFetchLink>
            ) : (
              <span className={statusClass}>{status.label}</span>
            )}
          </div>
        ) : null}

        {/* bottom-right: notch cut into the image panel holding the icon actions */}
        {from !== "preOwned" ? (
          <div className="absolute bottom-0 right-0 z-10 flex gap-1 lg:gap-1.5 rounded-tl-2xl bg-[#F3F2F7] pl-1.5 pt-1.5 pr-2 lg:pl-2 lg:pt-2 lg:pr-3">
            <span aria-hidden className="card-notch-corner absolute bottom-0 right-full size-3 lg:size-4" />
            <span aria-hidden className="card-notch-corner absolute bottom-full right-0 size-3 lg:size-4" />
            <button
              type="button"
              onClick={handleWishlist}
              disabled={wishlistState === "saving"}
              aria-label={wishlistState === "saved" ? `${name} is in your wishlist` : `Add ${name} to wishlist`}
              className={`${ICON_BUTTON} size-7 lg:size-9`}
            >
              <Heart className={`size-3.5 lg:size-4 ${wishlistState === "saved" ? "fill-primary text-primary" : ""}`} />
            </button>
            <button
              type="button"
              onClick={handleCompare}
              disabled={isComparing}
              aria-label={`Compare ${name}`}
              className={`${ICON_BUTTON} size-7 lg:size-9`}
            >
              <GitCompareArrows className="size-3.5 lg:size-4" />
            </button>
          </div>
        ) : null}
      </div>

      {/* Details */}
      <div className="flex flex-1 flex-col gap-1.5 lg:gap-2 p-2.5 lg:p-4 text-gray-700">
        {/* meta: category / brand link and stock */}
        <div className="flex items-center justify-between gap-2 text-[10px] lg:text-xs min-w-0">
          <div className="min-w-0 truncate text-secondary">
            {fromCategory ? (
              <PreFetchLink prefetch={false} href={`/brands/${requireString(categoryLink).toLowerCase()}`} className="capitalize hover:text-primary">
                {nodeOf(categoryName)}
              </PreFetchLink>
            ) : null}
            {from === "offer" && (
              <PreFetchLink prefetch={false} href={`/brands/${requireString(offerLink).toLowerCase()}`} className="capitalize hover:text-primary">
                {nodeOf(offerName)}
              </PreFetchLink>
            )}
            {categoryPageCond ? (
              <PreFetchLink prefetch={false} href={`/brands/${categoryPageLink}`} className="capitalize hover:text-primary">
                {nodeOf(categoryPageName)}
              </PreFetchLink>
            ) : null}
            {brandLink ? (
              <PreFetchLink prefetch={false} href={`/categories/${requireString(brandLink).toLowerCase()}`} className="capitalize hover:text-primary">
                {nodeOf(brandName)}
              </PreFetchLink>
            ) : null}
            {categoryCond ? (
              <PreFetchLink prefetch={false} href={`/categories/${categoryLink}`} className="capitalize hover:text-primary">
                {nodeOf(category)}
              </PreFetchLink>
            ) : null}
            {from === "preOwned" ? (
              <PreFetchLink prefetch={false} href={`/used-device?brand=${brand?.slug}`} className="capitalize hover:text-primary">
                {nodeOf(brand?.name)}
              </PreFetchLink>
            ) : null}
          </div>
          {from === "preOwned" && quantity !== undefined ? (
            <span className="shrink-0 text-gray-500">
              {nodeOf(quantity)} available
            </span>
          ) : inStockLabel ? (
            <span className={`shrink-0 font-medium ${inStockTone}`}>{inStockLabel}</span>
          ) : null}
        </div>

        <PreFetchLink prefetch={false} href={productHref} className="block">
          {/* margin, not padding: padding inside a line-clamp box shows the top of the hidden 3rd line */}
          <TitleTag className="text-sm lg:text-base xl:text-lg font-medium leading-snug text-gray-900 line-clamp-2 hover:text-secondary transition-colors">{nodeOf(name)}</TitleTag>
        </PreFetchLink>

        {/* price */}
        <div className="mt-auto pt-1">
          {from === "preOwned" ? <p className="text-[10px] lg:text-xs text-gray-500">Starting from</p> : null}
          <div className="flex flex-wrap items-baseline gap-x-2 gap-y-0.5">
            {from === "preOwned" ? (
              <span className="text-base lg:text-xl 2xl:text-2xl font-semibold text-gray-900 whitespace-nowrap">
                {/* One price when every listing costs the same ("৳ 23,500", not "৳ 23,500 - ৳ 23,500") */}
                {Number(rec(priceRange)?.min) === Number(rec(priceRange)?.max)
                  ? taka(rec(priceRange)?.min)
                  : `${taka(rec(priceRange)?.min)} - ${taka(rec(priceRange)?.max)}`}
              </span>
            ) : showPreOrderPrice ? (
              <span className="text-base lg:text-xl 2xl:text-2xl font-semibold text-gray-900 whitespace-nowrap">
                {taka(preOrderPrice)} <span className="text-[10px] lg:text-xs font-normal text-gray-500">booking money</span>
              </span>
            ) : Number(currentPrice) > 0 ? (
              <span className="text-base lg:text-xl 2xl:text-2xl font-semibold text-gray-900 whitespace-nowrap">{taka(currentPrice)}</span>
            ) : (
              // A product without a price yet showed "৳ 0"
              <span className="text-xs lg:text-sm font-semibold text-gray-500 whitespace-nowrap">Price coming soon</span>
            )}
            {/* AUDIT_NOTES N16 fixed: a 0 original price no longer renders a stray "0" */}
            {originalPriceCond && Number(originalPrice) > 0 ? (
              <span className="text-[10px] lg:text-sm text-gray-400 line-through whitespace-nowrap">{taka(originalPrice)}</span>
            ) : null}
          </div>
          {p?.purchase_point ? (
            <p className="mt-0.5 text-[10px] lg:text-xs text-amber-700">Earn {nodeOf(p?.purchase_point)} points</p>
          ) : null}
        </div>

        {/* actions: one wide action + view */}
        <div className="mt-1 lg:mt-2 flex items-center gap-1.5 lg:gap-2">
          {from === "preOwned" ? (
            <PreFetchLink
              prefetch={false}
              href={isStock ? `/used-device/${link}` : "#"}
              {...preOwnedLinkAttrs}
              className={isStock ? ctaActive : ctaDisabled}
            >
              {isStock ? "View all products" : "Out of stock"}
            </PreFetchLink>
          ) : isPreOrder ? (
            <PreFetchLink prefetch={false} href={`/product/${link}`} className={ctaActive}>
              Pre-order
            </PreFetchLink>
          ) : cardStockOut ? (
            <button type="button" disabled aria-disabled className={ctaDisabled}>
              Out of stock
            </button>
          ) : (
            <button type="button" onClick={openCartModal} aria-label={`Add ${name} to cart`} className={ctaActive}>
              <ShoppingBag className="size-3.5 lg:size-4.5" strokeWidth={2.25} />
              Add to Cart
            </button>
          )}
          <PreFetchLink prefetch={false} href={productHref} aria-label={`View ${name}`} className={`${ICON_BUTTON} ${ROW_HEIGHT} aspect-square shrink-0`}>
            <Eye className="size-4 lg:size-5" />
          </PreFetchLink>
        </div>
      </div>
      {hasOpenedCart && <CartModal isModalOpen={isModalOpen} setIsModalOpen={setIsModalOpen} name={name} currentPrice={currentPrice} image={image} slug={link} />}
    </div>
  );
};

export default CardMain;
