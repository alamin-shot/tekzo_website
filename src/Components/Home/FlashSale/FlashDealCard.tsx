"use client";

import Image from "next/image";
import dynamic from "next/dynamic";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { Zap, ShieldCheck, ArrowRight, GitCompareArrows } from "lucide-react";
import { useCompareActions } from "@/context/CompareContext";
import { isStockOut } from "@/utils/stock";
import { lowerOpt, rec } from "@/lib/json";
import { nodeOf, str } from "@/lib/render";
import { mediaSrc } from "@/lib/media";
import PreFetchLink from "@/Components/ReuseableComponent/CustomUIComponent/PreFetchLink";

// Same lazy cart modal CardMain opens from its Buy button.
const CartModal = dynamic(() => import("@/Components/ReuseableComponent/CartModal"), { ssr: false });

type FlashDealCardProps = {
  product: unknown;
  /** The first card: wider copy, orange frame, "Grab deal" button. */
  star?: boolean;
  /** This product has the biggest discount in the list. */
  topDiscount?: boolean;
};

const taka = (n: number) => `৳${n.toLocaleString()}`;

/** A home flash-sale card. Buy and Compare behave exactly like CardMain's. */
const FlashDealCard = ({ product, star = false, topDiscount = false }: FlashDealCardProps) => {
  const p = rec(product);
  const router = useRouter();
  const { addToCompare } = useCompareActions();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [hasOpenedCart, setHasOpenedCart] = useState(false);
  const [isComparing, setIsComparing] = useState(false);

  if (isModalOpen && !hasOpenedCart) setHasOpenedCart(true);

  const name = p?.product_name;
  const slug = str(p?.slug) ?? "";
  const href = `/product/${slug}`;
  const image = p?.product_image;
  const category = rec(p?.category);
  const current = Math.trunc(Number(p?.final_price) || 0);
  const original = Math.trunc(Number(p?.regular_price) || 0);
  const saved = original > current && current > 0 ? original - current : 0;
  const percent = saved ? Math.round((saved / original) * 100) : 0;
  const points = Number(p?.purchase_point) || 0;
  const rating = Number(p?.avg_rating) || 0;
  const isPreOrder = p?.is_prebook === true || p?.is_prebook === 1 || p?.is_prebook === "1";
  const stockOut = p?.is_stock !== undefined && p?.is_stock !== null && isStockOut(p?.is_stock, isPreOrder);

  // Same flow as CardMain: /compare needs the full product, so fetch it first.
  const handleCompare = async () => {
    if (isComparing) return;
    setIsComparing(true);
    let details: unknown = null;
    try {
      if (slug) {
        const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/product/${slug}`);
        if (res.ok) details = rec(await res.json())?.data ?? null;
      }
    } catch (err) {
      console.error("Compare fetch failed:", err);
    }
    try {
      const toCompare = details || product;
      if (toCompare) {
        addToCompare(toCompare);
        router.push("/compare");
      }
    } finally {
      setIsComparing(false);
    }
  };

  const buyLabel = stockOut ? "Stock Out" : star ? "Grab Hero Deal" : "Buy Now";

  return (
    <article
      className={`group relative flex h-full flex-col overflow-hidden rounded-2xl bg-white transition-shadow duration-300 hover:shadow-[0_14px_34px_rgba(15,23,42,0.12)] ${
        star ? "border-2 border-[#F07B2E]" : "ring-1 ring-gray-200"
      }`}
    >
      {topDiscount && !star && (
        <span className="absolute right-0 top-0 z-20 hidden sm:block rounded-bl-xl bg-[#1F2937] px-2.5 py-1 text-[9px] lg:text-[10px] font-bold uppercase tracking-wider text-white">Highest discount</span>
      )}

      {/* Image panel */}
      <div className={`relative ${star ? "bg-gradient-to-b from-[#FFF4EC] to-white" : "bg-[#F6F7F9]"}`}>
        <div className="absolute left-2 top-2 lg:left-3 lg:top-3 z-10 flex flex-col items-start gap-1">
          {star && <span className="rounded-md bg-[#F07B2E] px-2 py-0.5 text-[9px] lg:text-[10px] font-extrabold uppercase tracking-wider text-white">★ Star deal</span>}
          {percent > 0 && <span className="rounded-md bg-[#E0402F] px-2 py-0.5 text-[10px] lg:text-xs font-bold text-white">-{percent}% OFF</span>}
          {!star && <span className="rounded-md bg-[#FFE9DD] px-2 py-0.5 text-[9px] lg:text-[10px] font-bold uppercase tracking-wide text-[#C2410C]">Flash deal</span>}
        </div>
        <div className="absolute right-2 top-2 lg:right-3 lg:top-3 z-10 flex flex-col items-end gap-1">
          {star && rating > 0 && <span className="rounded-md bg-white/90 px-1.5 py-0.5 text-[10px] lg:text-xs font-semibold text-gray-800">★ {rating.toFixed(1)}</span>}
          {points > 0 && !topDiscount && <span className="rounded-md bg-[#0D7A6F] px-1.5 py-0.5 text-[9px] lg:text-[10px] font-bold text-white">+{points} Pts</span>}
        </div>
        <PreFetchLink prefetch={false} href={href} className="relative block aspect-square p-6 pt-10 lg:p-8 lg:pt-12">
          <Image
            src={mediaSrc(image)}
            alt={str(name) ?? ""}
            width={600}
            height={600}
            sizes="(max-width: 768px) 50vw, 25vw"
            className="h-full w-full object-contain transition-transform duration-300 group-hover:scale-105"
          />
        </PreFetchLink>
      </div>

      {/* Copy */}
      <div className="flex flex-1 flex-col gap-2 p-3 lg:p-4">
        {category?.name ? (
          <PreFetchLink prefetch={false} href={`/categories/${lowerOpt(category.slug)}`} className="w-fit max-w-full truncate rounded-full bg-[#0D7A6F]/10 px-2 py-0.5 text-[10px] lg:text-xs font-semibold text-[#0D7A6F] hover:bg-[#0D7A6F]/15">
            {nodeOf(category.name)}
          </PreFetchLink>
        ) : null}

        <PreFetchLink prefetch={false} href={href} className="block">
          <h3 className="line-clamp-2 text-sm lg:text-base font-semibold leading-snug text-gray-900 group-hover:text-[#0D7A6F]">{nodeOf(name)}</h3>
          {star && p?.headline ? <p className="mt-1 line-clamp-1 text-xs text-gray-500">{nodeOf(p.headline)}</p> : null}
        </PreFetchLink>

        <div className="flex flex-wrap items-baseline gap-x-2 gap-y-1">
          {current > 0 ? (
            <span className={`font-extrabold text-[#E0402F] ${star ? "text-xl lg:text-2xl" : "text-base lg:text-xl"}`}>{taka(current)}</span>
          ) : (
            <span className="text-sm font-semibold text-gray-500">Price coming soon</span>
          )}
          {saved > 0 && <span className="text-xs lg:text-sm text-gray-400 line-through">{taka(original)}</span>}
        </div>

        <div className="flex flex-wrap items-center gap-1.5 text-[10px] lg:text-xs">
          {saved > 0 && <span className="rounded-full bg-emerald-50 px-2 py-0.5 font-semibold text-emerald-700">Save {taka(saved)}</span>}
          {star && points > 0 && <span className="rounded-full bg-[#0D7A6F]/10 px-2 py-0.5 font-semibold text-[#0D7A6F]">+{points} Points</span>}
          {p?.official_warranty ? (
            <span className="inline-flex items-center gap-1 text-gray-600">
              <ShieldCheck className="size-3.5 text-[#0D7A6F]" /> Official warranty
            </span>
          ) : null}
        </div>

        {/* Actions: Buy/Pre-order + Compare, same behaviour as CardMain */}
        <div className="mt-auto flex items-center gap-2 pt-2">
          {isPreOrder ? (
            <PreFetchLink prefetch={false} href={href} className="flex h-9 lg:h-11 flex-1 items-center justify-center gap-1.5 rounded-xl bg-[#E0402F] text-xs lg:text-sm font-bold text-white hover:brightness-110">
              Pre Order <ArrowRight className="size-4" />
            </PreFetchLink>
          ) : (
            <button
              type="button"
              onClick={stockOut ? undefined : () => setIsModalOpen(true)}
              disabled={stockOut}
              aria-label={stockOut ? `${str(name) ?? "Product"} is stock out` : `Buy ${str(name) ?? ""}`}
              className={`flex h-9 lg:h-11 min-w-0 flex-1 items-center justify-center gap-1.5 rounded-xl px-2 text-xs lg:text-sm font-bold uppercase tracking-wide whitespace-nowrap ${
                stockOut ? "cursor-not-allowed bg-gray-200 text-gray-500" : "cursor-pointer bg-gradient-to-r from-[#E0402F] to-[#F07B2E] text-white shadow-sm hover:brightness-110"
              }`}
            >
              {!stockOut && !star && <Zap className="size-3.5 lg:size-4 fill-current" />}
              {star && !stockOut ? (
                <span className="truncate">
                  Grab <span className="hidden sm:inline">Hero </span>Deal
                </span>
              ) : (
                <span className="truncate">
                  {stockOut ? buyLabel : (
                    <>
                      Buy<span className="hidden sm:inline"> Now</span>
                    </>
                  )}
                </span>
              )}
              {!stockOut && star && <ArrowRight className="hidden sm:block size-4 shrink-0" />}
            </button>
          )}
          <button
            type="button"
            onClick={handleCompare}
            disabled={isComparing}
            title="Add to compare"
            aria-label={`Compare ${str(name) ?? ""}`}
            className="flex h-9 lg:h-11 shrink-0 items-center justify-center gap-1 rounded-xl border border-gray-200 px-2 lg:px-3 text-xs font-semibold text-gray-700 hover:border-[#0D7A6F] hover:text-[#0D7A6F] cursor-pointer"
          >
            <GitCompareArrows className="size-4" />
            <span className={star ? "hidden sm:inline" : "hidden xl:inline"}>{isComparing ? "Adding…" : "Compare"}</span>
          </button>
        </div>
      </div>

      {hasOpenedCart && <CartModal isModalOpen={isModalOpen} setIsModalOpen={setIsModalOpen} name={name} currentPrice={current} image={image} slug={slug} />}
    </article>
  );
};

export default FlashDealCard;
