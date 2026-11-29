"use client";

import React, { useState, useEffect } from "react";
import { createPortal } from "react-dom";
import { useIsClient } from "@/hooks/useIsClient";
import Image from "next/image";
import { X } from "lucide-react";
import { useRouter } from "next/navigation";
import type { GuestCartItem } from "@/types/cart";
import { GUEST_CART_MAX_QUANTITY, mergeGuestItem, readGuestCartList, writeGuestCart } from "@/lib/guestCart";
import clientFetchAPI from "@/utils/clientFetchAPI";
import { getAuthUser } from "@/utils/getAuthUser";
import { motion, AnimatePresence } from "framer-motion";
import { fireCartAdded } from "@/context/CounterContext";
import { lockScroll, unlockScroll } from "@/utils/scrollLock";
import type { CartColorOption, CartModalProps } from "@/types/props/product";
import type { AddToCartEvent } from "@/types/tracking";
import { fieldsOf, filterList, findList, isList, itemAt, itemOpt, localeOpt, rec, requireString } from "@/lib/json";
import { idKey, keyFrom, nodeOf, str } from "@/lib/render";
import { pushDataLayer } from "@/tracking/dataLayer";
import VariantSelect from "./VariantSelect";

// `v.stock === true || v.stock === 1` / `v.attribute?.id` — throw for a null variant, as before.
const isInStockVariant = (v: unknown): boolean => {
  const stock = fieldsOf(v).stock;
  return stock === true || stock === 1;
};
const attrIdOf = (item: unknown): unknown => rec(fieldsOf(item).attribute)?.id;
// `value.includes(text)` (no optional chaining): strings and arrays; anything else throws.
const includesStrict = (value: unknown, text: string): boolean => {
  if (typeof value === "string" || isList(value)) return value.includes(text);
  throw new TypeError("value.includes is not a function");
};
// `list?.method(fn)`: undefined for a nullish list, throws for a non-array.
const someOpt = (list: unknown, fn: (item: unknown) => boolean): boolean | undefined => {
  if (list === null || list === undefined) return undefined;
  if (!isList(list)) throw new TypeError("value.some is not a function");
  return list.some(fn);
};
const findOpt = (list: unknown, fn: (item: unknown) => boolean): unknown =>
  list === null || list === undefined ? undefined : findList(list, fn);
const filterOpt = (list: unknown, fn: (item: unknown) => boolean): unknown[] | undefined =>
  list === null || list === undefined ? undefined : filterList(list, fn);

export default function CartModal({
  isModalOpen,
  setIsModalOpen,
  name,
  currentPrice,
  image,
  slug,
}: CartModalProps) {
  const router = useRouter();
  const [loading, setLoading] = useState(true);
  const [productData, setProductData] = useState<unknown>(null);
  const [selectedColorId, setSelectedColorId] = useState<unknown>(null);
  const [selectedVariant, setSelectedVariant] = useState<unknown>(null);
  const [variantOptions, setVariantOptions] = useState<unknown[]>([]);
  const [colors, setColors] = useState<CartColorOption[]>([]);
  // `productData?.x` / `selectedVariant?.x` reads
  const pdx = rec(productData);
  const sv = rec(selectedVariant);
  const [quantity, setQuantity] = useState(1);
  const [addingToCart, setAddingToCart] = useState(false);
  const [isAdded, setIsAdded] = useState(false);
  const mounted = useIsClient();

  const productSlug =
    slug || (name ? requireString(name).toLowerCase().replace(/\s+/g, "-") : "");

  // Reset when the modal closes, and show the loader when it opens for a
  // product (adjusting state during render instead of in the effect below).
  const [lastRequest, setLastRequest] = useState<{ isModalOpen: boolean; productSlug: unknown }>({ isModalOpen: false, productSlug: "" });
  if (lastRequest.isModalOpen !== isModalOpen || lastRequest.productSlug !== productSlug) {
    setLastRequest({ isModalOpen, productSlug });
    if (isModalOpen) {
      setLoading(Boolean(productSlug));
    } else {
      setIsAdded(false);
    }
  }

  useEffect(() => {
    if (isModalOpen) {
      lockScroll();
    } else {
      unlockScroll();
    }
    return () => unlockScroll();
  }, [isModalOpen]);

  useEffect(() => {
    if (!isModalOpen || !productSlug) {
      return;
    }

    const controller = new AbortController();

    const loadProduct = async () => {
      try {
        const res = await fetch(
          `${process.env.NEXT_PUBLIC_API_URL}/product/${String(productSlug)}`,
          { signal: controller.signal },
        );
        if (!res.ok) throw new Error(`fetch failed`);
        const json: unknown = await res.json();
        const data = rec(json)?.data;
        if (!data) throw new Error("No product data");

        const variantsRaw = rec(data)?.variants;
        const imagesRaw = rec(data)?.images;
        const allVariants = isList(variantsRaw) ? variantsRaw : [];
        const allImages = isList(imagesRaw) ? imagesRaw : [];

        // 1. Map unique colors from images
        const colorOptions = allImages
          .filter((img) => rec(rec(img)?.attribute)?.id)
          .map((img): CartColorOption => ({
            id: rec(fieldsOf(img).attribute)?.id,
            color: rec(fieldsOf(img).attribute)?.color,
            image: fieldsOf(img).image_path,
          }))
          .filter(
            (value, index, self) =>
              self.findIndex((v) => v.id === value.id) === index,
          );

        // 2. Identify which colors actually have stock
        const colorsWithStock = colorOptions.filter((color) =>
          allVariants.some(
            (v) =>
              attrIdOf(v) === color.id &&
              isInStockVariant(v),
          ),
        );

        // 3. Logic: Show available first. Use a color with stock if available, else fallback to first color.
        const initialColor = colorsWithStock[0] || colorOptions[0];
        const initialColorId = initialColor?.id || null;

        // 4. Filter variants for that specific color
        const initialVariants = allVariants.filter(
          (v) => attrIdOf(v) === initialColorId,
        );

        // 5. Pick the first in-stock variant within that color, or fallback to first overall
        const firstInStock =
          initialVariants.find(isInStockVariant) ||
          initialVariants[0];

        if (controller.signal.aborted) return;
        setProductData(data);
        setColors(colorOptions);
        setSelectedColorId(initialColorId);
        setVariantOptions(initialVariants);
        setSelectedVariant(firstInStock);
      } catch (error) {
        // The cleanup below cancels the request when the modal closes or the
        // product changes (and React Strict Mode runs effects twice in dev) —
        // that's expected, not an error.
        if (controller.signal.aborted || rec(error)?.name === "AbortError") return;
        console.error("CartModal Error:", error);
      } finally {
        if (!controller.signal.aborted) setLoading(false);
      }
    };

    loadProduct();
    return () => controller.abort();
  }, [isModalOpen, productSlug]);

  const handleSelectColor = (colorId: unknown) => {
    if (!productData) return;
    const variantsForColor =
      filterOpt(pdx?.variants, (v) => attrIdOf(v) === colorId) || [];

    // Automatically select the first in-stock variant for the new color
    const bestVariant =
      variantsForColor.find(isInStockVariant) ||
      variantsForColor[0];

    setSelectedColorId(colorId);
    setVariantOptions(variantsForColor);
    setSelectedVariant(bestVariant);
  };

  const handleSelectVariant = (variantId: string) => {
    const active = findList(
      fieldsOf(productData).variants,
      (v) => String(fieldsOf(v).id) === String(variantId),
    );
    if (active) setSelectedVariant(active);
  };

  const handleQuantity = (direction: "down" | "up") => {
    setQuantity((prev) =>
      direction === "down" ? Math.max(1, prev - 1) : Math.min(GUEST_CART_MAX_QUANTITY, prev + 1),
    );
  };

  // Guest cart line for the selected variant (F1: used by Add To Cart and Buy Now).
  const saveGuestCartItem = () => {
    const cart = readGuestCartList("findIndex");
    const variant = fieldsOf(selectedVariant);
    const product = fieldsOf(productData);
    const matchesItem = (item: unknown) => fieldsOf(item).variantId === variant.id;
    // `x > 0` and `-` convert to numbers, as Number() does
    const offerPrice =
      variant.final_price ||
      (Number(variant.discount_amount) > 0
        ? Math.max(0, Number(variant.regular_price || 0) - Number(variant.discount_amount || 0))
        : variant.regular_price) ||
      0;
    const cartItem: GuestCartItem = {
      slug: product.slug,
      productId: product.id,
      variantId: variant.id,
      quantity,
      productName: product.product_name,
      productImage: rec(variant.attribute)?.image || product.product_image || rec(itemOpt(product.images, 0))?.image_path || "",
      variantPrice: offerPrice,
      regularPrice: variant.regular_price || 0,
      maxRetailPrice: product.max_retail_price || product.regular_price || variant.regular_price || 0,
      variantAttr: variant.attribute_value || "",
      variantSku: sv?.sku || "",
      productBrand: rec(pdx?.brand)?.name || "",
      productCategory: rec(pdx?.category)?.name || "",
      bookingAmount: product.booking_amount || 0,
    };
    mergeGuestItem(cart, matchesItem, cartItem, quantity);
    writeGuestCart(cart);
  };

  const handleAddToCart = async () => {
    if (addingToCart || isAdded || !productData || !selectedVariant) return;
    setAddingToCart(true);
    try {
      const user = await getAuthUser();
      if (user) {
        await clientFetchAPI("/customer/carts", "POST", {
          variant_id: fieldsOf(selectedVariant).id,
          quantity,
        });
      } else {
        saveGuestCartItem();
      }
      {
        const gtmPayload: AddToCartEvent = {
          event: "add_to_cart",
          ecommerce: {
            currency: "BDT",
            value: sv?.regular_price || 0,
            items: [
              {
                item_id: pdx?.id,
                item_name: pdx?.product_name,
                item_brand: rec(pdx?.brand)?.name,
                item_category: rec(pdx?.category)?.name,
                item_sku: sv?.sku,
                item_variant: sv?.attribute_value ? requireString(sv.attribute_value).split(',').join('/') : "",
                quantity,
                price: sv?.regular_price || 0,
              },
            ],
          },
        };
        pushDataLayer(gtmPayload);
        setIsAdded(true);
        fireCartAdded();
        setTimeout(() => setIsAdded(false), 2000);
      }
    } catch (error) {
      console.error(error);
    } finally {
      setAddingToCart(false);
    }
  };

  const handleBuyNow = async () => {
    if (!productData || !selectedVariant) return;
    setAddingToCart(true);
    try {
      const user = await getAuthUser();
      if (user) {
        await clientFetchAPI("/customer/carts", "POST", {
          variant_id: fieldsOf(selectedVariant).id,
          quantity,
        });
      } else {
        saveGuestCartItem();
      }
      setIsModalOpen(false);
      router.push("/checkout");
    } catch (error) {
      setIsModalOpen(false);
      router.push("/checkout");
    } finally {
      setAddingToCart(false);
    }
  };

  const handleViewProduct = () => {
    if (productData) {
      setIsModalOpen(false);
      router.push(`/product/${String(fieldsOf(productData).slug)}`);
    }
  };

  const selectedImage =
    rec(findOpt(pdx?.images, (img) => attrIdOf(img) === selectedColorId))
      ?.image_path || image;
  const isOutOfStock =
    !selectedVariant ||
    (sv?.stock !== true && sv?.stock !== 1);

  const modalContent = (
    <AnimatePresence>
      {isModalOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[3100] flex items-start md:items-center justify-center p-3 md:p-6 bg-black/40 backdrop-blur-sm overflow-y-auto"
          onClick={() => setIsModalOpen(false)}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            className="relative w-full max-w-5xl bg-[#f0f1f5] rounded-3xl md:rounded-[45px] p-4 sm:p-6 md:p-12 shadow-2xl max-h-[calc(100dvh-1.5rem)] md:max-h-[calc(100dvh-3rem)] lg:max-h-[90vh] overflow-y-auto overscroll-contain scrollbar-hide"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={() => setIsModalOpen(false)}
              className="absolute right-4 top-4 md:right-8 md:top-8 z-10 text-gray-400 hover:text-black transition-colors"
            >
              <X size={26} />
            </button>

            {loading ? (
              <div className="animate-pulse grid grid-cols-1 md:grid-cols-12 gap-6 pt-8">
                <div className="md:col-span-3 space-y-4">
                  <div className="h-56 bg-gray-300 rounded-3xl" />
                </div>
                <div className="md:col-span-6 space-y-4">
                  <div className="h-10 w-3/4 bg-gray-300 rounded" />
                  <div className="h-56 bg-gray-300 rounded-3xl" />
                </div>
              </div>
            ) : (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="grid grid-cols-1 md:grid-cols-12 gap-6 md:gap-8"
              >
                {/* Left: Action Buttons & Large Image */}
                <div className="md:col-span-3 flex flex-col items-center gap-5">
                  <div className="relative w-full h-48 sm:h-56 md:h-72 mt-6 lg:mt-0">
                    <Image
                      src={
                        includesStrict(selectedImage,
                          "https://d2c2zgda4zwbg9.cloudfront.net/",
                        )
                          ? str(selectedImage) ?? ""
                          : "/placeholder.jpg"
                      }
                      alt={str(name) ?? ""}
                      fill sizes="(max-width: 1023px) 90vw, 400px"
                      className="object-contain"
                    />
                  </div>
                  <div className="w-full space-y-3 hidden lg:block">
                    <button
                      onClick={handleBuyNow}
                      disabled={isOutOfStock}
                      className={`block w-full text-center py-3 font-bold rounded-xl ${isOutOfStock ? "bg-gray-400 text-gray-600 cursor-not-allowed" : "bg-secondary text-white cursor-pointer"}`}
                    >
                      {isOutOfStock ? "Out of Stock" : "Buy Now"}
                    </button>
                    <button
                      onClick={handleAddToCart}
                      disabled={isOutOfStock || addingToCart || isAdded}
                      className={`block w-full text-center py-3 font-bold rounded-xl transition-all ${isOutOfStock ? "bg-gray-300 text-gray-600 cursor-not-allowed" : "bg-primary text-white cursor-pointer"}`}
                    >
                      {addingToCart
                        ? "Adding..."
                        : isAdded
                          ? "Added Successfully!"
                          : "Add To Cart"}
                    </button>
                    <button
                      onClick={handleViewProduct}
                      className="block w-full text-center py-3 bg-white rounded-xl cursor-pointer"
                    >
                      View Product
                    </button>
                  </div>
                </div>

                {/* Center: Details & Selection */}
                <div className="md:col-span-6 space-y-4">
                  <h2 className="text-2xl md:text-4xl font-bold">
                    {nodeOf(pdx?.product_name || name)}
                  </h2>
                  <p className="text-xl md:text-2xl font-semibold">
                    ৳{" "}
                    {nodeOf(localeOpt(sv?.final_price) ||
                      currentPrice)}
                  </p>
                  <p className="text-sm text-gray-500">
                    Brand: {nodeOf(rec(pdx?.brand)?.name || "N/A")}
                  </p>

                  <div className="space-y-3 mt-2">
                    <p className="text-sm font-medium">Choose Color</p>
                    <div className="flex flex-wrap gap-2">
                      {colors.map((color) => {
                        const hasStock = someOpt(
                          pdx?.variants,
                          (v) =>
                            attrIdOf(v) === color.id &&
                            isInStockVariant(v),
                        );
                        return (
                          <button
                            key={keyFrom(color.id)}
                            onClick={() => handleSelectColor(color.id)}
                            className={`flex items-center gap-2 px-3 py-2 rounded-md border cursor-pointer ${
                              selectedColorId === color.id
                                ? "border-orange-500 bg-white shadow-sm"
                                : hasStock
                                  ? "border-gray-300 bg-white"
                                  : "border-gray-200 bg-gray-100 opacity-60"
                            }`}
                          >
                            <Image
                              // src={color.image}
                              src={
                                includesStrict(color?.image,
                                  "https://d2c2zgda4zwbg9.cloudfront.net/",
                                )
                                  ? str(color?.image) ?? ""
                                  : "/placeholder.jpg"
                              }
                              alt={str(color.color) ?? ""}
                              width={40}
                              height={40}
                              className="object-cover"
                            />
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <div className="flex flex-col gap-2">
                    <label className="text-sm font-semibold text-gray-700">
                      Choose Variant
                    </label>
                    <VariantSelect
                      label="Choose Variant"
                      variants={variantOptions}
                      selectedId={String(sv?.id || "")}
                      isInStock={isInStockVariant}
                      onSelect={handleSelectVariant}
                    />
                  </div>

                  {/* Quantity */}

                  <div className="flex flex-col gap-2">
                    <label className="text-sm font-semibold text-gray-700 ">
                      Quantity
                    </label>
                    <div className="flex items-center gap-1 ">
                      <div className="flex items-center border border-gray-200 rounded-lg bg-white">
                        <button
                          onClick={() => handleQuantity("down")}
                          disabled={isOutOfStock || quantity <= 1}
                          className="w-10 h-10 flex items-center justify-center disabled:text-gray-300"
                        >
                          −
                        </button>
                        <div className="w-12 h-10 flex items-center justify-center font-medium">
                          {quantity}
                        </div>
                        <button
                          onClick={() => handleQuantity("up")}
                          disabled={isOutOfStock}
                          className="w-10 h-10 flex items-center justify-center disabled:text-gray-300"
                        >
                          +
                        </button>
                      </div>
                      {isOutOfStock && (
                        <span className="ml-2 text-xs font-medium text-red-500 uppercase">
                          Out of Stock
                        </span>
                      )}
                    </div>
                  </div>
                </div>

                {/* Right: Small Info */}
                <div className="md:col-span-3 hidden lg:flex lg:flex-col  lg:items-end lg:justify-end">
                  <div className="text-right">
                    <p className="text-xs text-gray-500">Color Selected</p>
                    <p
                      className={`font-medium ${isOutOfStock ? "text-red-500" : "text-blue-500"}`}
                    >
                      {nodeOf(colors.find((c) => c.id === selectedColorId)?.color ||
                        "N/A")}
                    </p>
                  </div>
                  <div className="relative w-16 h-20 ml-4">
                    <Image
                      src={
                        includesStrict(selectedImage,
                          "https://d2c2zgda4zwbg9.cloudfront.net/",
                        )
                          ? str(selectedImage) ?? ""
                          : "/placeholder.jpg"
                      }
                      alt=""
                      fill sizes="64px"
                      className="object-contain"
                    />
                  </div>
                </div>
                {/* sm devices: View Product scrolls with the content; the two buy actions are pinned below it */}
                <button
                  onClick={handleViewProduct}
                  className="lg:hidden block w-full text-center py-2.5 text-sm bg-white rounded-xl cursor-pointer"
                >
                  View Product
                </button>
                {/* action buttons for sm devices: pinned to the bottom of the scrolling popup so they never need scrolling to.
                    The negative bottom offset matches the popup's padding, so the bar sits flush with its bottom edge. */}
                <div className="lg:hidden sticky -bottom-4 sm:-bottom-6 z-10 -mx-4 sm:-mx-6 -mb-4 sm:-mb-6 px-4 sm:px-6 pt-3 pb-4 sm:pb-5 bg-[#f0f1f5]/95 backdrop-blur-sm border-t border-gray-200 shadow-[0_-8px_20px_rgba(15,23,42,0.06)]">
                  <div className="grid grid-cols-2 gap-2">
                    <button
                      onClick={handleBuyNow}
                      disabled={isOutOfStock}
                      className={`block w-full text-center py-3 text-sm sm:text-base font-bold rounded-xl ${isOutOfStock ? "bg-gray-400 text-gray-600 cursor-not-allowed" : "bg-secondary text-white cursor-pointer"}`}
                    >
                      {isOutOfStock ? "Out of Stock" : "Buy Now"}
                    </button>
                    <button
                      onClick={handleAddToCart}
                      disabled={isOutOfStock || addingToCart || isAdded}
                      className={`block w-full text-center py-3 text-sm sm:text-base font-bold rounded-xl transition-all ${isOutOfStock ? "bg-gray-300 text-gray-600 cursor-not-allowed" : "bg-primary text-white cursor-pointer"}`}
                    >
                      {addingToCart
                        ? "Adding..."
                        : isAdded
                          ? "Added Successfully!"
                          : "Add To Cart"}
                    </button>
                  </div>
                </div>
              </motion.div>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );

  if (!mounted) return null;
  return createPortal(modalContent, document.body);
}
