"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import type { ReactNode } from "react";
import type { DeviceCardProps } from "@/types/props/product";
import { fieldsOf, filterList, findList, rec, requireString } from "@/lib/json";
import { nodeOf, str } from "@/lib/render";
import { taka } from "@/lib/money";
import dynamic from "next/dynamic";
import Link from "next/link";
import PreFetchLink from "../ReuseableComponent/CustomUIComponent/PreFetchLink";
import { useRouter } from "next/navigation";
import type { GuestCartItem } from "@/types/cart";
import { hasPreOwnedItem, incrementOrAddGuestItem, readGuestCartList, writeGuestCart } from "@/lib/guestCart";
import clientFetchAPI from "@/utils/clientFetchAPI";
import { getAuthUser } from "@/utils/getAuthUser";

// only mounts after a user opens it, and swiper only ships to routes that
// actually render this
const DeviceSidebar = dynamic(() => import("./DeviceSidebar"), {
  ssr: false,
});

// `x.attributes.find(fn)` behind `listing?.` — undefined for a nullish listing, throws without attributes
const attrsFind = (listing: unknown, fn: (a: unknown) => boolean): unknown =>
  listing === null || listing === undefined ? undefined : findList(rec(listing)?.attributes, fn);
// `a.name` — throws for a null attribute, as before
const attrName = (a: unknown): unknown => fieldsOf(a).name;

const QUALITY_STYLE: Record<string, string> = {
  Excellent: "bg-emerald-50 text-emerald-700",
  Good: "bg-sky-50 text-sky-700",
  Fair: "bg-amber-50 text-amber-700",
  Low: "bg-red-50 text-red-600",
};

// Same shape as the product card buttons (CardMain)
const ACTION =
  "flex-1 inline-flex items-center justify-center h-9 lg:h-10 rounded-xl text-xs lg:text-sm font-semibold whitespace-nowrap transition-colors cursor-pointer";

/**
 * Admin values often arrive in capitals ("CHINA"); show whole capitalised
 * words of 4+ letters in title case ("China") but keep acronyms like "USA",
 * "SIM" and mixed tokens like "E-SIM" or "128GB" as entered.
 */
const readableValue = (value: unknown): ReactNode => {
  if (typeof value !== "string") return nodeOf(value);
  return value.replace(/\b[A-Z]{4,}\b/g, (word) => word.charAt(0) + word.slice(1).toLowerCase());
};

function SpecRow({ label, children }: { label: ReactNode; children: ReactNode }) {
  return (
    <div className="flex items-center justify-between gap-3">
      <dt className="text-gray-500 shrink-0">{label}</dt>
      <dd className="font-medium text-gray-900 text-right min-w-0 truncate">{children}</dd>
    </div>
  );
}

export default function DeviceCard({ listing, from, className }: DeviceCardProps) {
  const lst = rec(listing);
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [buyingNow, setBuyingNow] = useState(false);
  const [imageLoaded, setImageLoaded] = useState(false);
  const imageRef = useRef<HTMLImageElement>(null);
  const router = useRouter();

  // If from homepage, treat is_stock as always true
  // Same out-of-stock rule as the listing modal (DeviceSidebar): a listing is
  // out of stock when is_stock is false or its stock is false / 0.
  const isOutOfStock = lst?.stock === false || lst?.stock === 0;
  const isStock = from === "homePage" ? true : Boolean(lst?.is_stock) && !isOutOfStock;

  // Extract quality level from condition (e.g., "Excellent - Pre-Owned" -> "Excellent")
  const getQualityLevel = () => {
    const conditionAttr = attrsFind(
      listing, (a) => attrName(a) === "Condition",
    );
    if (!conditionAttr) return null;
    // `.split` on a non-string value threw; kept
    const quality = requireString(fieldsOf(conditionAttr).value).split(" - ")[0]; // Extract "Excellent" from "Excellent - Pre-Owned"
    return quality;
  };

  const qualityLevel = getQualityLevel();

  const regularPrice = Math.trunc(Number(lst?.regular_price) || 0);
  const finalPrice = Math.trunc(
    Number(lst?.final_price ?? lst?.regular_price) || 0,
  );
  const hasDiscount =
    Number(lst?.discount_amount) > 0 && !!lst?.discount_label;

  const saveToLocalCart = (quantity = 1) => {
    const cart = readGuestCartList("some");
    // `id?.toString()` (String() for a non-nullish id)
    const slug = lst?.slug || (lst?.id === null || lst?.id === undefined ? undefined : String(lst.id));

    // Check if pre_owned_id already exists in cart
    const preOwnedExists = hasPreOwnedItem(cart, lst?.id);

    // If pre_owned_id already exists, don't add it again
    if (preOwnedExists) {
      return;
    }

    const matchesItem = (item: unknown) => fieldsOf(item).slug === slug && fieldsOf(item).variantId === lst?.id;
    incrementOrAddGuestItem(cart, matchesItem, quantity, (): GuestCartItem => {
      const productImage = lst?.product_image || "";
      return {
        slug: slug,
        productId: lst?.product_id || 0,
        variantId: lst?.id,
        productVariantId: lst?.product_variant_id || 0,
        quantity,
        pre_owned_id: lst?.id,
        productName: lst?.product_name || "",
        productImage,
        variantPrice: lst?.final_price ?? lst?.regular_price ?? 0,
        regularPrice: lst?.regular_price ?? lst?.final_price ?? 0,
      };
    });
    writeGuestCart(cart);
  };

  const handleBuyNow = async () => {
    if (buyingNow) return;
    setBuyingNow(true);

    try {
      const user = await getAuthUser();
      if (user) {
        const cartPayload = {
          variant_id: lst?.product_variant_id,
          pre_owned_id: lst?.id,
          quantity: 1,
          ...(lst?.booking_amount
            ? { booking_amount: lst.booking_amount }
            : {}),
          ...(lst?.purchase_point
            ? { purchase_point: lst.purchase_point }
            : {}),
        };
        await clientFetchAPI(`/customer/carts`, "POST", cartPayload);
      } else {
        saveToLocalCart(1);
      }
      router.push("/checkout");
    } catch (err) {
      console.error("Buy Now error:", err);
      saveToLocalCart(1);
      router.push("/checkout");
    } finally {
      setBuyingNow(false);
    }
  };

  return (
    <>
      <div
        // onClick={handleCardClick}
        className={`${className ?? ""} ${from === "homePage" ? "lg:rounded-4xl" : ""} group flex flex-col overflow-hidden rounded-2xl border border-gray-100 shadow bg-white transition-all duration-300 hover:border-secondary/40 hover:shadow-[0_12px_32px_rgba(254,118,45,0.12)]`}
      >
        {/* stock:{listing?.is_stock ? "available" : "stock out"} */}
        {/* Image Section */}
        <PreFetchLink
          prefetch={false}
          href={`/used-device/product/${String(lst?.slug)}?preOwnedId=${String(lst?.id)}`}
          className="relative aspect-square shrink-0 overflow-hidden group" // Added group in case you want to trigger the hover scale
        >
          {!imageLoaded && (
            <div className="skeleton absolute inset-0 rounded-none" />
          )}
          <Image
            ref={imageRef}
            src={str(lst?.product_image || "/placeholder.jpg") ?? ""}
            alt={str(lst?.product_name || "Product image") ?? ""}
            fill
            sizes="(max-width: 768px) 50vw, (max-width: 1280px) 25vw, 20vw"
            onLoad={() => setImageLoaded(true)}
            className={`object-cover transition-all duration-300 ease-in-out group-hover:scale-105 ${imageLoaded ? "opacity-100" : "opacity-0"}`}
          />

          {nodeOf(lst?.is_box && (
            <div className="absolute bottom-0 left-0 z-10 rounded-tr-lg lg:rounded-tr-2xl bg-dark text-primary text-[7px] lg:text-[9px] 2xl:text-[10px] font-medium px-1.5 lg:px-2.5 py-0.5 lg:py-1 pr-2 lg:pr-4 tracking-wide uppercase">
              {lst?.is_box ? "Original Box Available" : ""}
            </div>
          ))}
        </PreFetchLink>
        {/* Body Section */}
        <div className="p-2.5 md:p-4 flex flex-col flex-1">
          <h3 className="mb-2 lg:mb-3 text-base lg:text-xl 2xl:text-2xl font-semibold tracking-tight text-gray-900">
            {nodeOf(lst?.product_name)}
          </h3>
          {/* Specs: grey label on the left, value on the right */}
          <dl className="flex flex-col gap-1.5 lg:gap-2 bg-dark p-2.5 lg:p-4 rounded-xl text-xs lg:text-sm">
            {nodeOf(attrsFind(listing, (a) => attrName(a) === "Storage") && (
              <SpecRow label="Storage">{readableValue(fieldsOf(attrsFind(listing, (a) => attrName(a) === "Storage")).value)}</SpecRow>
            ))}
            {nodeOf(lst?.battery_health && (
              <SpecRow label="Battery">
                <span className={`rounded-md px-1.5 py-0.5 ${Number(lst?.battery_health) >= 85 ? "bg-emerald-50 text-emerald-700" : "bg-amber-50 text-amber-700"}`}>
                  {nodeOf(lst?.battery_health)}%
                </span>
              </SpecRow>
            ))}
            {nodeOf(lst?.charging_time && <SpecRow label="Cycle count">{nodeOf(lst?.charging_time)}</SpecRow>)}
            {qualityLevel && (
              <SpecRow label="Condition">
                <span className={`rounded-md px-1.5 py-0.5 ${QUALITY_STYLE[qualityLevel] ?? "bg-gray-100 text-gray-700"}`}>{qualityLevel}</span>
              </SpecRow>
            )}
            {(listing === null || listing === undefined ? undefined : filterList(rec(listing)?.attributes, (a) => attrName(a) !== "Storage" && attrName(a) !== "Condition")
              .map((a, i) => (
                <SpecRow key={i} label={nodeOf(rec(a)?.name)}>{readableValue(rec(a)?.value)}</SpecRow>
              )))}
            {nodeOf(lst?.official_service_warranty && (
              <SpecRow label="Official warranty">{nodeOf(lst?.official_service_warranty)}</SpecRow>
            ))}
          </dl>

          {/* Price + actions pinned to the bottom so every card in a row lines up */}
          <div className="mt-auto pt-3 lg:pt-4">
            <div className="flex flex-wrap items-baseline gap-x-2 gap-y-1 mb-3">
              <p className="text-lg lg:text-2xl font-semibold text-gray-900 leading-none">{taka(finalPrice)}</p>
              {hasDiscount && (
                <>
                  <span className="text-xs lg:text-sm text-gray-500 line-through">{taka(regularPrice)}</span>
                  <span className="rounded bg-primary text-white text-[10px] lg:text-xs font-semibold px-1.5 py-0.5 uppercase tracking-wide">
                    {nodeOf(fieldsOf(listing).discount_label)}
                  </span>
                </>
              )}
            </div>

            {isStock ? (
              <div className="flex gap-2">
                <button
                  onClick={handleBuyNow}
                  disabled={buyingNow}
                  className={`${ACTION} bg-secondary text-white hover:bg-[#0b666b] disabled:opacity-70`}
                >
                  {buyingNow ? "Processing..." : "Buy Now"}
                </button>
                <Link
                  prefetch={false}
                  href={`/used-device/product/${String(lst?.slug)}?preOwnedId=${String(lst?.id)}`}
                  className={`${ACTION} border border-gray-300 bg-white text-gray-800 hover:border-secondary hover:text-secondary`}
                >
                  View Details
                </Link>
              </div>
            ) : (
              <button type="button" disabled className={`${ACTION} w-full bg-gray-100 text-gray-500 cursor-not-allowed`}>
                Out of Stock
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Device Sidebar — only mount when open to avoid stacking fixed layers per card */}
      {isSidebarOpen && (
        <DeviceSidebar
          isOpen={isSidebarOpen}
          onClose={() => setIsSidebarOpen(false)}
          listing={listing}
          setIsSidebarOpen={setIsSidebarOpen}
        />
      )}
    </>
  );
}
