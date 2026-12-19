"use client";
import { formatLaunchDate, isStockOut as isVariantStockOut, isUpcomingFlag } from "@/utils/stock";
import React, { useState, useEffect, useRef, useMemo } from "react";
import { formatHtml } from "@/lib/formatHtml";
import Image from "next/image";
import Breadcrumbs from "@/Components/ReuseableComponent/ProductDetails/ProductBreadcrumbs";
import Banner from "../Banner";
import PricingSelector from "./PricingSelector";
import DynamicPills from "@/Components/ReuseableComponent/ProductDetails/DynamicPills";
import RelatedProducts from "./RelatedProducts";
import StickyBottomBar from "./StickyBottomBar";
import { useRouter } from "next/navigation";
import type { GuestCartItem } from "@/types/cart";
import { readGuestCartList, replaceGuestItem, writeGuestCart } from "@/lib/guestCart";
import clientFetchAPI from "@/utils/clientFetchAPI";
import fetchPublicAPI from "@/utils/fetchPublicAPI";
import { getAuthUser } from "@/utils/getAuthUser";
import ShareDetails from "./ShareDetails";
import { fireCartAdded, fireWishlistAdded } from "@/context/CounterContext";
import TekzoCareCard from "./TekzoCare/TekzoCareCard";
import ProductRatingReviewsCards from "./ProductRatingReviewsCards";
import ProductBenefits from "./ProductBenefits";
import ShippingDetails from "./ShippingDetails";
import GiftForUser from "./Gift/GiftForUser";
import { ChevronLeft, ChevronRight, Layers, Menu, Search } from "lucide-react";
import SidebarFunction from "@/Components/Navbar/NavFunction/SidebarFunction";
import Coupon from "./Coupon";
import PreFetchLink from "../CustomUIComponent/PreFetchLink";
import NoProductFound from "@/Components/ReuseableComponent/NoProductFound";
import styles from "./ProductDetails.module.css";
import { useCompareActions } from "@/context/CompareContext";
import SearchBar from "../SearchBar";
import { buildVariantSlides, MEDIA_URL_PREFIXES, resolveImageSrc } from "@/utils/variantImages";
import useAutoSlide from "@/hooks/useAutoSlide";
import type { CareSelection, PolicyLink, ProductDetailsProps, ProductTopNavProps } from "@/types/props/product";
import { addJs, fieldsOf, filterList, findIndexList, findList, isList, itemAt, itemOpt, lengthOpt, lengthStrict, localeOpt, mapList, mapOpt, rec, requireString } from "@/lib/json";
import { idKey, keyFrom, nodeOf, str } from "@/lib/render";
import { pushDataLayer } from "@/tracking/dataLayer";
import { mediaSrc, mediaUrl } from "@/lib/media";

// `v.stock === true || v.stock === 1` — throws for a null variant, as before.
const isInStockVariant = (v: unknown): boolean => {
  const stock = fieldsOf(v).stock;
  return stock === true || stock === 1;
};
// `x.attribute?.id` — throws for a null item, as before.
const attrIdOf = (item: unknown): unknown => rec(fieldsOf(item).attribute)?.id;
// `x?.variants?.filter(fn)`: undefined for missing variants, throws for a non-array.
const filterOpt = (list: unknown, fn: (item: unknown) => boolean): unknown[] | undefined =>
  list === null || list === undefined ? undefined : filterList(list, fn);
// `path?.includes(text)` on a string or array value (throws when there is no .includes).
const includesOpt = (value: unknown, text: string): boolean | undefined => {
  if (value === null || value === undefined) return undefined;
  if (typeof value === "string" || isList(value)) return value.includes(text);
  throw new TypeError("value.includes is not a function");
};

// Utility function to extract storage capacity and convert to bytes for sorting
const getStorageInBytes = (storageString: string) => {
  if (!storageString) return -1;

  const match = storageString.match(/(\d+(?:\.\d+)?)\s*(TB|GB|MB)/i);
  if (!match) return -1;

  const value = parseFloat(match[1]);
  const unit = match[2].toUpperCase();

  switch (unit) {
    case "TB":
      return value * 1024 * 1024 * 1024 * 1024;
    case "GB":
      return value * 1024 * 1024 * 1024;
    case "MB":
      return value * 1024 * 1024;
    default:
      return -1;
  }
};

// Sort variants by storage capacity (largest first) then alphabetically
const sortVariantsByStorage = (variants: unknown[]) => {
  return variants;
  // return [...variants].sort((a, b) => {
  //   const aStorage = getStorageInBytes(a?.attribute_value || "");
  //   const bStorage = getStorageInBytes(b?.attribute_value || "");

  //   // If both have storage, sort by storage descending
  //   if (aStorage !== -1 && bStorage !== -1) {
  //     return bStorage - aStorage;
  //   }

  //   // If only a has storage, put it first
  //   if (aStorage !== -1) return -1;

  //   // If only b has storage, put it first
  //   if (bStorage !== -1) return 1;

  //   // If neither has storage, sort alphabetically
  //   return (a?.attribute_value || "").localeCompare(b?.attribute_value || "");
  // });
};

const DEFAULT_POLICIES: PolicyLink[] = [
  { name: "Privacy Policy", type: "privacy-policy" },
  { name: "Terms & Conditions", type: "terms-condition" },
  { name: "Return Policy", type: "return-policy" },
  { name: "Refund Policy", type: "refund-policy" },
  { name: "Warranty Policy", type: "warranty-policy" },
  { name: "Exchange Policy", type: "exchange-policy" },
  { name: "Delivery Policy", type: "delivery-policy" },
  { name: "Pre-Order Policy", type: "preorder-policy" },
  { name: "Emi and Payment Policy", type: "emi-policy" },
  { name: "Care Policy", type: "care-policy" },
];

const ProductTopNav = ({ companySetting, policies }: ProductTopNavProps) => {
  const logoSrc = rec(companySetting)?.company_logo || "/nav-logo.png";
  const companyName = rec(companySetting)?.company_name || "TEKZO";
  // `policies.length > 0` (ToNumber of the length)
  const policiesList = policies && Number(lengthStrict(policies)) > 0 ? policies : DEFAULT_POLICIES;

  return (
    <div className="lg:hidden flex items-center justify-between bg-dark rounded-xl px-3 sm:px-3.5 h-11 sm:h-12 border border-gray-200/80 mb-3 shadow-none w-full gap-2 sm:gap-4">
      {/* 1. Logo at top left */}
      <PreFetchLink prefetch={false} href="/" aria-label={`${String(companyName)} Home`} className="flex items-center shrink-0">
        <Image src={mediaSrc(logoSrc)} alt={str(companyName) ?? ""} width={100} height={24} className="h-5 sm:h-5.5 w-auto max-w-[85px] sm:max-w-[95px] object-contain" priority />
      </PreFetchLink>

      {/* 2. Policies - Desktop only with justify-between */}
      <nav aria-label="Policies" className="hidden lg:flex flex-1 min-w-0 overflow-x-auto no-scrollbar scroll-smooth items-center justify-between gap-1 sm:gap-2 px-1 ml-4">
        {mapList(policiesList, (policy, idx) => (
          <PreFetchLink
            key={keyFrom(fieldsOf(policy).type || idx)}
            prefetch={false}
            href={`/policy/${String(fieldsOf(policy).type)}`}
            className="text-xs sm:text-[13px] font-medium text-slate-700 hover:text-primary transition-colors whitespace-nowrap px-1.5 sm:px-2 py-1 rounded-lg hover:bg-black/5 shrink-0"
          >
            {nodeOf(fieldsOf(policy).name)}
          </PreFetchLink>
        ))}
      </nav>

      {/* 3. Menu Button - Mobile only */}
      <div className="flex lg:hidden items-center">
        <SidebarFunction companySetting={companySetting}>
          <button
            type="button"
            aria-label="Open menu"
            className="flex items-center gap-1.5 px-2.5 py-1 sm:px-3 sm:py-1.5 rounded-xl bg-white hover:bg-gray-100 active:scale-95 transition-all text-slate-800 text-xs font-semibold cursor-pointer border border-gray-200/80 select-none shrink-0"
          >
            <Menu className="w-3.5 h-3.5 text-secondary stroke-[2.2]" />
            <span>Menu</span>
          </button>
        </SidebarFunction>
      </div>
    </div>
  );
};

const MobileProductTopNav = ProductTopNav;

export default function ProductDetails({ productDetails, relatedProductsData, reviewsData, supportPhone, companySetting, policies = [], afterDetails }: ProductDetailsProps) {
  // `productDetails?.x` reads; non-optional `productDetails.x` reads use fieldsOf (throws for null, as before)
  const pd = rec(productDetails);
  const [internalSetting, setInternalSetting] = useState<unknown>(companySetting || null);
  const [internalPolicies, setInternalPolicies] = useState<unknown>(lengthOpt(policies) ? policies : null);

  useEffect(() => {
    if (!companySetting && !internalSetting) {
      fetchPublicAPI("/settings")
        .then((res) => {
          if (rec(res)?.data) setInternalSetting(rec(res)?.data);
        })
        .catch(() => {});
    }
  }, [companySetting, internalSetting]);

  useEffect(() => {
    if ((!policies || !lengthStrict(policies)) && !internalPolicies) {
      fetchPublicAPI("/policies")
        .then((res) => {
          if (rec(res)?.data) setInternalPolicies(rec(res)?.data);
        })
        .catch(() => {});
    }
  }, [policies, internalPolicies]);

  const activeCompanySetting = companySetting || internalSetting;
  const activePolicies = lengthOpt(policies) ? policies : lengthOpt(internalPolicies) ? internalPolicies : DEFAULT_POLICIES;
  const [selectedVariant, setSelectedVariant] = useState<unknown>(() => {
    if (!lengthOpt(pd?.variants)) return null;
    const inStock = filterList(fieldsOf(productDetails).variants, isInStockVariant);
    return inStock.length > 0 ? inStock[0] : itemAt(fieldsOf(productDetails).variants, 0);
  });
  // `selectedVariant?.x` reads (current render's variant)
  const sv = rec(selectedVariant);
  const [activeIndex, setActiveIndex] = useState(() => {
    if (!lengthOpt(pd?.variants) || !pd?.images) return 0;
    const inStock = filterList(fieldsOf(productDetails).variants, isInStockVariant);
    const defaultVariant = inStock.length > 0 ? inStock[0] : itemAt(fieldsOf(productDetails).variants, 0);
    const idx = findIndexList(fieldsOf(productDetails).images, (img) => attrIdOf(img) === rec(rec(defaultVariant)?.attribute)?.id);
    return idx !== -1 ? idx : 0;
  });
  // Starts true so the initial (priority/LCP) image isn't hidden behind the
  // opacity-0 fade — Chrome excludes opacity:0 elements from LCP candidacy,
  // so gating the very first paint on a JS onLoad + CSS transition round
  // trip was measurably delaying LCP beyond when the image bytes actually
  // arrived. The skeleton/fade is still used for later variant switches.
  const [mainImageLoaded, setMainImageLoaded] = useState(true);
  const mainImageRef = useRef<HTMLImageElement>(null);
  const isFirstImageRender = useRef(true);

  // Main gallery slides: the selected variant's own images (attribute.images,
  // primary first). While the colour thumbnail and the selected variant
  // disagree (no variant for that colour), keep showing the colour image as
  // before.
  const colorImage = rec(itemOpt(pd?.images, activeIndex));
  const colorAttrId = rec(colorImage?.attribute)?.id;
  const variantMatchesColor = Boolean(selectedVariant) && (!colorAttrId || rec(sv?.attribute)?.id === colorAttrId);
  const colorImagePath = colorImage?.image_path;
  const productName = pd?.product_name;
  const gallerySlides = useMemo(() => {
    if (variantMatchesColor) {
      return buildVariantSlides(selectedVariant, { fallbackSrc: colorImagePath, fallbackAlt: productName });
    }
    const src = resolveImageSrc(colorImagePath);
    return src ? [{ id: src, src, alt: productName || "Product image" }] : [];
  }, [variantMatchesColor, selectedVariant, colorImagePath, productName]);
  const gallery = useAutoSlide(gallerySlides.length, { resetKey: `${String(sv?.id ?? "")}|${activeIndex}` });
  const mainSlide = gallerySlides[gallery.index];
  const mainImageSrc = mainSlide?.src || "/placeholder.jpg";

  // reset the skeleton whenever the shown image changes (slide, thumbnail click, variant switch)
  useEffect(() => {
    if (isFirstImageRender.current) {
      isFirstImageRender.current = false;
      return;
    }
    setMainImageLoaded(false);
    // If the browser already has this image cached, it can finish loading
    // before React attaches the onLoad listener below, so that event never
    // fires and the skeleton gets stuck. Checking .complete here covers that.
    if (mainImageRef.current?.complete) {
      setMainImageLoaded(true);
    }
  }, [mainImageSrc]);
  const [selectedGiftId, setSelectedGiftId] = useState<unknown>(() => rec(itemOpt(pd?.gift_products, 0))?.gift_id || "");
  const variantContainerDesktopRef = useRef<HTMLDivElement>(null);
  const variantContainerRef = useRef<HTMLDivElement>(null);
  const [addingToCart, setAddingToCart] = useState(false);
  const [isAdded, setIsAdded] = useState(false);
  const [quantity, setQuantity] = useState(1);
  const [selectedTekzoCare, setSelectedTekzoCare] = useState<CareSelection>(null);
  const [compareAdded, setCompareAdded] = useState(false);
  const [buyingNow, setBuyingNow] = useState(false);
  const [wishlistAdding, setWishlistAdding] = useState(false);
  const [wishlistAdded, setWishlistAdded] = useState(false);
  const router = useRouter();
  const { addToCompare } = useCompareActions();
  const [activePillTab, setActivePillTab] = useState("specifications");

  const availableVariants = useMemo(() => {
    const variants = filterOpt(pd?.variants, isInStockVariant) || [];
    return sortVariantsByStorage(variants);
  }, [pd?.variants]);

  const handleDecrement = () => {
    if (quantity > 1) setQuantity((prev) => prev - 1);
  };

  const handleIncrement = () => {
    setQuantity((prev) => prev + 1);
  };
  // A new product (client navigation between products) resets the variant
  // and image (adjusted during render, not in an effect).
  const [syncedProduct, setSyncedProduct] = useState<unknown>(productDetails);
  if (productDetails !== syncedProduct) {
    setSyncedProduct(productDetails);
    if (Number(lengthOpt(pd?.variants)) > 0) {
      const inStockVariants = filterList(fieldsOf(productDetails).variants, isInStockVariant);

      // 2. fallback: variant
      const defaultVariant = inStockVariants.length > 0 ? inStockVariants[0] : itemAt(fieldsOf(productDetails).variants, 0);

      setSelectedVariant(defaultVariant);

      // image sync
      if (pd?.images) {
        const matchingImgIndex = findIndexList(fieldsOf(productDetails).images, (img) => attrIdOf(img) === rec(fieldsOf(defaultVariant).attribute)?.id);
        if (matchingImgIndex !== -1) setActiveIndex(matchingImgIndex);
      }
    }
  }

  // Choosing an image of another colour selects that colour's variant
  // (adjusted during render when activeIndex changes, not in an effect).
  const [syncedActiveIndex, setSyncedActiveIndex] = useState(activeIndex);
  if (activeIndex !== syncedActiveIndex) {
    setSyncedActiveIndex(activeIndex);
    const activeImgColorId = rec(rec(itemOpt(pd?.images, activeIndex))?.attribute)?.id;
    const colorVariants = activeImgColorId && rec(sv?.attribute)?.id !== activeImgColorId
      ? filterOpt(pd?.variants, (v) => attrIdOf(v) === activeImgColorId)
      : null;

    if (colorVariants !== null && Number(lengthStrict(colorVariants)) > 0) {
      const inStock = findList(colorVariants, isInStockVariant);
      setSelectedVariant(inStock || itemAt(colorVariants, 0));
    }
  }

  // A different variant starts again from quantity 1
  const [syncedVariantId, setSyncedVariantId] = useState<unknown>(sv?.id);
  if (sv?.id !== syncedVariantId) {
    setSyncedVariantId(sv?.id);
    if (selectedVariant) setQuantity(1);
  }

  useEffect(() => {
    const ref = variantContainerDesktopRef.current || variantContainerRef.current;
    if (selectedVariant && ref) {
      const activeElement = ref.querySelector(`[data-id="${String(fieldsOf(selectedVariant).id)}"]`);
      if (activeElement) {
        activeElement.scrollIntoView({ behavior: "smooth", block: "nearest" });
      }
    }
  }, [selectedVariant]);

  useEffect(() => {
    localStorage.removeItem("userGiftData");
  }, []);

  // Default to the first gift whenever none is chosen (during render; only
  // when that gift has an id, so this always settles).
  if (!selectedGiftId && Number(lengthOpt(pd?.gift_products)) > 0) {
    const firstGiftId = rec(itemAt(fieldsOf(productDetails).gift_products, 0))?.gift_id;
    if (firstGiftId) setSelectedGiftId(firstGiftId);
  }

  const saveToLocalCart = (quantity = 1) => {
    const cart = readGuestCartList("findIndex");
    const matchesItem = (item: unknown) => fieldsOf(item).slug === fieldsOf(productDetails).slug && fieldsOf(item).variantId === fieldsOf(selectedVariant).id;

    const giftList = pd?.gift_products;
    const selectedGiftObj = rec(selectedGiftId ? (giftList === null || giftList === undefined ? undefined : findList(giftList, (g) => String(fieldsOf(g).gift_id) === String(selectedGiftId))) : null);

    const isPrebook = sv?.is_prebook || pd?.is_prebook;
    // `productDetails.x` / `selectedVariant.x` — throw for null, as before
    const product = fieldsOf(productDetails);
    const variant = fieldsOf(selectedVariant);

    const cartItem: GuestCartItem = {
      slug: product.slug,
      productId: product.id,
      variantId: variant.id,
      quantity: quantity, // Use actual quantity for pre-booking
      // Cache product info so checkout page doesn't need to re-fetch from API
      productName: product.product_name,
      productImage: rec(variant.attribute)?.image || product.product_image || rec(itemOpt(product.images, 0))?.image_path || "",
      variantPrice:
        variant.final_price ||
        (Number(variant.discount_amount) > 0 ? Math.max(0, Number(variant.regular_price || 0) - Number(variant.discount_amount || 0)) : variant.regular_price) ||
        0,
      regularPrice: variant.regular_price || 0,
      maxRetailPrice: product.max_retail_price || product.regular_price || variant.regular_price || 0,
      variantAttr: variant.attribute_value || "",
      variantSku: sv?.sku || "",
      productBrand: rec(pd?.brand)?.name || "",
      productCategory: rec(pd?.category)?.name || "",
      bookingAmount: product.booking_amount || 0,
      ...(isPrebook ? { is_prebook: true } : {}),
      ...(selectedGiftId
        ? {
            giftId: String(selectedGiftId),
            // Gift product data stored in cart item — no separate localStorage key needed
            giftProductName: rec(selectedGiftObj?.product)?.product_name || "",
            giftProductImage: rec(selectedGiftObj?.product)?.product_image || "",
          }
        : {}),
      ...(selectedTekzoCare?.care_id
        ? {
            tekzoCareId: selectedTekzoCare.care_id,
            tekzoCareAmount: selectedTekzoCare.amount,
            tekzoCarePlanName: selectedTekzoCare.planName,
          }
        : {}),
    };

    replaceGuestItem(cart, matchesItem, cartItem);

    writeGuestCart(cart);
  };

  // Stock-out: selected variant has no stock and nothing is pre-bookable.
  const isStockOut = isVariantStockOut(sv?.stock, Boolean(sv?.is_prebook || pd?.is_prebook));

  const handleBuyNow = async () => {
    if (isStockOut) return;
    if (buyingNow) return;
    setBuyingNow(true);

    try {
      const user = await getAuthUser();
      const isPrebook = sv?.is_prebook || pd?.is_prebook;

      if (user) {
        await clientFetchAPI(`/customer/carts`, "POST", {
          variant_id: fieldsOf(selectedVariant).id,
          quantity: quantity, // Use actual quantity for pre-booking
          ...(isPrebook || pd?.booking_amount ? { booking_amount: fieldsOf(productDetails).booking_amount || 0 } : {}),
          ...(pd?.purchase_point ? { purchase_point: fieldsOf(productDetails).purchase_point } : {}),
          ...(selectedGiftId ? { gift_id: selectedGiftId } : {}),
          ...(selectedTekzoCare?.care_id ? { care_id: selectedTekzoCare.care_id } : {}),
          ...(isPrebook ? { is_prebook: true } : {}),
        });
      } else {
        // Guest: cart item includes giftId, giftProductName, giftProductImage, tekzoCare* — no separate keys needed
        saveToLocalCart(quantity);
      }

      // Only redirect to checkout if successful
      router.push("/checkout");
    } catch (err) {
      console.error("Buy Now error:", err);
      // Show error message to user
      alert(fieldsOf(err).message || "Failed to process pre-order. Please try again or contact support.");
    } finally {
      setBuyingNow(false);
    }
  };

  const handleAddToCart = async () => {
    if (addingToCart || isAdded) return;
    setAddingToCart(true);
    try {
      const user = await getAuthUser();
      const isPrebook = sv?.is_prebook || pd?.is_prebook;

      // F1: guests add to the guest cart instead of being sent to /login
      if (!user) saveToLocalCart(quantity);
      else await clientFetchAPI(`/customer/carts`, "POST", {
        variant_id: fieldsOf(selectedVariant).id,
        quantity: quantity, // Use actual quantity for pre-booking
        ...(isPrebook || pd?.booking_amount ? { booking_amount: fieldsOf(productDetails).booking_amount || 0 } : {}),
        ...(pd?.purchase_point ? { purchase_point: fieldsOf(productDetails).purchase_point } : {}),
        ...(selectedGiftId ? { gift_id: selectedGiftId } : {}),
        ...(selectedTekzoCare?.care_id ? { care_id: selectedTekzoCare.care_id } : {}),
        ...(isPrebook ? { is_prebook: true } : {}),
      });

      // GTM Event
      pushDataLayer({
        event: "add_to_cart",
        ecommerce: {
          currency: "BDT",
          value: isPrebook ? fieldsOf(productDetails).booking_amount || 0 : sv?.regular_price || 0,
          items: [
            {
              item_id: pd?.id,
              item_name: pd?.product_name,
              item_brand: rec(pd?.brand)?.name,
              item_category: rec(pd?.category)?.name,
              item_variant: sv?.sku,
              quantity: quantity,
              price: isPrebook ? fieldsOf(productDetails).booking_amount || 0 : sv?.regular_price || 0,
            },
          ],
        },
      });

      setIsAdded(true);
      fireCartAdded();
      setTimeout(() => setIsAdded(false), 2000);
    } catch (err) {
      console.error("Add to Cart Error:", err);
      // Show error message to user
      alert(fieldsOf(err).message || "Failed to add item to cart. Please try again.");
    } finally {
      setAddingToCart(false);
    }
  };

  const handleVariantClick = (variant: unknown) => {
    setSelectedVariant(variant);
    if (pd?.images) {
      const matchingImgIndex = findIndexList(fieldsOf(productDetails).images, (img) => attrIdOf(img) === rec(fieldsOf(variant).attribute)?.id);
      if (matchingImgIndex !== -1) setActiveIndex(matchingImgIndex);
    }
  };

  const handleAddToCompare = () => {
    addToCompare(productDetails);
    setCompareAdded(true);
    router.push("/compare");
    setTimeout(() => setCompareAdded(false), 2000);
  };

  const handleWishlist = async () => {
    if (wishlistAdding || wishlistAdded) return;
    const user = await getAuthUser();
    if (!user) {
      router.push("/login");
      return;
    }
    if (!sv?.id) return;
    setWishlistAdding(true);
    try {
      await clientFetchAPI("/customer/wishlists", "POST", {
        variant_id: sv.id,
        quantity,
      });
      pushDataLayer({
        event: "add_to_wishlist",
        ecommerce: {
          currency: "BDT",
          value: sv?.regular_price || 0,
          items: [
            {
              item_id: sv?.id,
              item_name: pd?.product_name,
              item_brand: rec(pd?.brand)?.name,
              item_category: rec(pd?.category)?.name,
              quantity: quantity,
              price: sv?.regular_price || 0,
            },
          ],
        },
      });
      setWishlistAdded(true);
      fireWishlistAdded();
    } catch (err) {
      console.error("Wishlist error:", err);
    } finally {
      setWishlistAdding(false);
    }
  };

  const currentActiveColorId = useMemo(() => rec(rec(itemOpt(pd?.images, activeIndex))?.attribute)?.id, [pd?.images, activeIndex]);

  // Pricing & offer calculation (following PricingSelector.jsx)
  const isPreOrder = Boolean(sv?.is_prebook || pd?.is_prebook);
  // Coming soon: the variant price is the expected price, with no discount.
  const isUpcoming = isUpcomingFlag(pd?.is_upcoming);
  const launchDate = isUpcoming ? formatLaunchDate(pd?.expected_launch_date) : null;
  const preOrderLabel = isUpcoming ? "Pre-book" : "Pre Order";
  const basePriceWithoutCare = sv?.regular_price || pd?.regular_price || 0;
  const baseFinalPrice = sv?.final_price || sv?.regular_price || pd?.final_price || pd?.regular_price || 0;
  const actualCareAmount = selectedTekzoCare?.care_id ? selectedTekzoCare?.amount || 0 : 0;
  const regularPrice = addJs(basePriceWithoutCare, actualCareAmount);
  const offerPrice = addJs(baseFinalPrice, actualCareAmount);
  const hasOffer = !isUpcoming && Number(basePriceWithoutCare) > 0 && basePriceWithoutCare !== baseFinalPrice && Number(baseFinalPrice) > 0;
  const hasCoupon = Boolean(rec(pd?.coupon)?.code);
  const hasGifts = Boolean(pd?.gift_products && Number(lengthStrict(pd.gift_products)) > 0);

  if (!productDetails) {
    return (
      <>
        <title>No Products Found - Tekzo</title>
        <ProductTopNav companySetting={activeCompanySetting} policies={activePolicies} />
        <Banner image={"/all-product-banner.webp"} title={"not found"} hideImageOnMobile={true} />
        <NoProductFound></NoProductFound>
      </>
    );
  }

  // if (!selectedVariant) {
  //   return <Loader />;
  // }

  return (
    <div className="">
      <ProductTopNav companySetting={activeCompanySetting} policies={activePolicies} />
      {/* <div className="lg:hidden"> 
      <SearchBar />
      </div> */}
      <div className="hidden lg:block">
      <Banner image={rec(pd?.brand)?.shop_banner || "/all-product-banner.webp"} title={rec(pd?.brand)?.name} logo={rec(pd?.brand)?.primary_logo} hideImageOnMobile={true} />
      </div>

      <div className="my-rounded-t   lg:bg-[#e4ecea] mt-3 lg:mt-5">
        <div className="my-rounded  bg-[#e4ecea] lg:bg-dark pb-4 lg:pb-0">
          <div className="bg-dark my-rounded-t p-4 lg:p-8">
            <Breadcrumbs product={productDetails} from={"productDetails"} />
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-3 lg:pb-5">
            {/* LEFT SIDE: Product Info */}
            <div className=" bg-dark px-4 lg:px-8  space-y-3 lg:space-y-4 order-2 lg:order-1 my-rounded-b">
              <h1 className="text-3xl text-gray-800">{nodeOf(pd?.product_name)}</h1>
              <p className="text-sm text-gray-500 leading-relaxed">{nodeOf(pd?.headline)}</p>
              {isUpcoming && (
                <p className="text-sm font-semibold text-blue-600">
                  Upcoming{launchDate ? ` · Expected launch: ${launchDate}` : ""}
                </p>
              )}
              <div className="w-full mt-3 flex items-center justify-between gap-2 sm:gap-4 p-3 lg:p-4 rounded-xl lg:rounded-2xl bg-[#e4ecea] text-xs sm:text-sm font-medium text-slate-600">
                <button onClick={handleAddToCompare} className="flex gap-1 items-center px-2 sm:px-3 py-1 rounded-xl cursor-pointer">
                  <span className="font-semibold text-gray-700">{compareAdded ? "Added!" : "Compare"}</span>
                  <Image src={"/sidebar-icons/compare.png"} alt="compare icon" width={72} height={72} className="w-7 sm:w-8 2xl:w-9 h-auto" />
                </button>

                <p className="whitespace-nowrap">
                  <span className="font-semibold text-gray-700">Status:</span>{" "}
                  <span className={`font-bold ${isUpcoming || sv?.is_prebook || pd?.is_prebook ? "text-blue-600" : sv?.stock ? "text-green-600" : "text-red-500"}`}>
                    {sv?.is_prebook || pd?.is_prebook ? "Pre-Book" : isUpcoming ? "Coming Soon" : sv?.stock ? "Available" : "Out of Stock"}
                  </span>
                </p>

                <div className="flex gap-2 items-center">
                  <span className="font-semibold text-[#7B7BFF]">Brand:</span>{" "}
                  <PreFetchLink prefetch={false} href={`/brands/${String(rec(pd?.brand)?.slug)}`} className="inline-block">
                    {mediaUrl(rec(pd?.brand)?.primary_logo) ? (
                      <Image src={mediaSrc(rec(pd?.brand)?.primary_logo)} alt={str(rec(pd?.brand)?.name) || "brand icon"} width={128} height={96} className="w-12 sm:w-14 2xl:w-15 h-auto" />
                    ) : (
                      // no usable logo from the API: show the brand name instead of a broken image
                      <span className="font-semibold text-gray-900">{nodeOf(rec(pd?.brand)?.name)}</span>
                    )}
                  </PreFetchLink>
                </div>
              </div>
              <PricingSelector
                selectedVariant={selectedVariant}
                quantity={quantity}
                setQuantity={setQuantity}
                careAmount={selectedTekzoCare?.amount || 0}
                hasCare={Boolean(selectedTekzoCare?.care_id)}
                isPreOrder={isPreOrder}
                bookingAmount={pd?.booking_amount || 0}
                isUpcoming={isUpcoming}
              />

              {/* Benefits Row (Purchase Points, Booking Money, EMI Details) - Moved to left side after PricingSelector */}
              <ProductBenefits productDetails={productDetails} product={selectedVariant} />
              {/* variant for small screen */}
              <div className="lg:hidden bg-black/5 z-10 rounded-xl p-3 flex flex-col gap-2">
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2 min-w-0">
                    <div className="w-5 h-5 rounded-md bg-secondary/15 text-secondary flex items-center justify-center shrink-0">
                      <Layers className="w-3.5 h-3.5 text-secondary stroke-[2.2]" />
                    </div>
                    <span className="text-xs font-bold text-gray-900 tracking-tight whitespace-nowrap">Variants</span>
                  </div>
                  {nodeOf(sv?.attribute_value && (
                    <span className="text-[10px] font-semibold px-2 py-0.5 rounded-md bg-secondary/10 text-secondary truncate max-w-[140px]">{nodeOf(sv.attribute_value)}</span>
                  ))}
                </div>
                <div ref={variantContainerRef} className="flex flex-col gap-1.5 overflow-y-auto max-h-[220px]">
                  {sortVariantsByStorage(availableVariants.filter((v) => attrIdOf(v) === currentActiveColorId)).map((item) => {
                    const isSelected = sv?.id === fieldsOf(item).id;
                    return (
                      <div
                        key={idKey(item)}
                        data-id={fieldsOf(item).id}
                        onClick={() => handleVariantClick(item)}
                        className={`flex items-center justify-center text-center p-3 text-xs font-medium rounded-lg transition-all cursor-pointer break-all whitespace-normal overflow-hidden border border-secondary shrink-0
                    ${isSelected ? "bg-secondary" : "bg-transparent text-gray-800"}`}
                      >
                        <div className="flex gap-1 w-full">
                          {" "}
                          {/* Added w-full here to ensure inner content spreads correctly */}
                          <div className="w-[20%] p-0.5 flex bg-[#D9D9D9] rounded-md">
                            <Image src={mediaSrc(rec(rec(item)?.attribute)?.image)} alt="variant image" width={150} height={150} className="object-cover" />
                          </div>
                          <div className="w-[80%] grid grid-cols-2 gap-1 content-center">
                            {mapList(rec(item)?.attribute_values, (i) => (
                              <span key={idKey(i)} className="bg-[#D9D9D9] py-1 px-1.5 rounded-md break-all flex justify-center items-center">
                                <span>{nodeOf(rec(i)?.value)}</span>
                              </span>
                            ))}
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Discount Section - Mobile only (hidden if no coupon and no gifts) */}
              {(hasCoupon || hasGifts) && (
                <div className="lg:hidden space-y-3">
                  {hasCoupon && <Coupon productDetails={productDetails} />}
                  {hasGifts && <GiftForUser productDetails={productDetails} onGiftSelect={setSelectedGiftId} />}
                </div>
              )}

              {/* Action Buttons - Desktop */}
              {!isStockOut ? (
                <div className="hidden lg:grid grid-cols-1 md:grid-cols-2 gap-3 lg:gap-4 ">
                  <button
                    onClick={handleBuyNow}
                    disabled={buyingNow}
                    className="bg-secondary text-white py-2.5 lg:py-4 2xl:py-7 rounded-[20px] font-semibold lg:font-bold transition-all active:translate-y-0.5 cursor-pointer disabled:opacity-70"
                  >
                    {buyingNow ? "Processing..." : sv?.is_prebook || pd?.is_prebook ? `${preOrderLabel} (${String(fieldsOf(productDetails).booking_amount || 0)}৳)` : "Buy Now"}
                  </button>

                  <button
                    onClick={handleAddToCart}
                    disabled={addingToCart || isAdded}
                    className=" rounded-[20px] bg-primary overflow-hidden transition-all active:translate-y-0.5 w-full group disabled:opacity-70"
                  >
                    <div className=" rounded-[20px] w-full h-full py-2.5 lg:py-4 flex justify-center items-center ">
                      <span className="font-semibold lg:font-bold text-white">{addingToCart ? "Adding..." : isAdded ? "Added!" : "Add to Bag"}</span>
                    </div>
                  </button>
                </div>
              ) : (
                <div className="mb-4 hidden lg:block">
                  <button type="button" disabled aria-disabled="true" className="w-full bg-gray-300 text-gray-600 py-2.5 lg:py-4 2xl:py-7 rounded-xl lg:rounded-[20px] font-bold cursor-not-allowed">
                    {isUpcoming ? "Coming Soon" : "Stock Out"}
                  </button>
                </div>
              )}

              {/* Share Details - Large screen only (after Buy Now) */}
              <div className="hidden lg:block pt-1">
                <ShareDetails selectedVariant={selectedVariant} quantity={quantity} supportPhone={supportPhone} />
              </div>
            </div>

            {/* PHOTO GALLERY FOR MOBILE*/}
            <div className="relative overflow-hidden bg-dark  flex flex-col items-center justify-center order-1 lg:order-2 ">
              {/* price bar badge */}
              <div className="absolute top-0 left-4 md:top-2 md:left-4 lg:top-4 lg:left-4 xl:top-6 xl:left-6 2xl:top-8 2xl:left-8 z-10 select-none pointer-events-none">
                <Image
                  src={"/product-details/price-tag-for-website.webp"}
                  alt="price badge"
                  width={190}
                  height={80}
                  priority={false}
                  className="w-36 sm:w-40 md:w-44 lg:w-40 xl:w-48 2xl:w-52 h-auto"
                />
                <div className="absolute left-[15%] right-[19%] top-[8%] h-[56%] flex flex-col justify-center text-white select-none pointer-events-none drop-shadow-[0_1px_1px_rgba(0,0,0,0.35)]">
                  {isPreOrder ? (
                    <>
                      <label className="text-[8.5px] sm:text-[9px] md:text-[10px] lg:text-[9px] xl:text-[10px] 2xl:text-[11px] text-white/85 leading-none whitespace-nowrap">Pre-Book Price:</label>
                      <span className="text-xs sm:text-[13px] md:text-sm lg:text-xs xl:text-sm 2xl:text-base font-bold text-white leading-tight whitespace-nowrap mt-0.5 tracking-tight">
                        Tk. {localeOpt(pd?.booking_amount || 0)}
                      </span>
                    </>
                  ) : hasOffer ? (
                    <>
                      <div className="flex items-center gap-1 text-[8.5px] sm:text-[9px] md:text-[10px] lg:text-[9px] xl:text-[10px] 2xl:text-[11px] text-white/80 leading-none whitespace-nowrap">
                        <span>Regular:</span>
                        <span className="line-through text-white/65">Tk. {localeOpt(basePriceWithoutCare || 0)}</span>
                      </div>
                      <div className="flex items-baseline gap-1 text-white leading-tight whitespace-nowrap mt-0.5">
                        <span className="text-[9px] sm:text-[10px] md:text-[11px] lg:text-[10px] xl:text-[11px] 2xl:text-xs font-semibold text-amber-200">Offer:</span>
                        <span className="text-xs sm:text-[13px] md:text-sm lg:text-xs xl:text-sm 2xl:text-base font-bold text-white tracking-tight">Tk. {localeOpt(baseFinalPrice || 0)}</span>
                      </div>
                    </>
                  ) : (
                    <>
                      <label className="text-[8.5px] sm:text-[9px] md:text-[10px] lg:text-[9px] xl:text-[10px] 2xl:text-[11px] text-white/85 leading-none whitespace-nowrap">{isUpcoming ? "Expected Price:" : "Regular Price:"}</label>
                      <span className="text-xs sm:text-[13px] md:text-sm lg:text-xs xl:text-sm 2xl:text-base font-bold text-white leading-tight whitespace-nowrap mt-0.5 tracking-tight">
                        Tk. {localeOpt(basePriceWithoutCare || 0)}
                      </span>
                    </>
                  )}
                </div>
              </div>

              {/* warranty badge */}
              {nodeOf(pd?.official_warranty && (
                <Image
                  src={"/official-logoo.webp"}
                  alt="warranty logo"
                  width={120}
                  height={120}
                  className="w-25 lg:w-[100px] 2xl:w-[120px] absolute top-0 right-4 lg:top-4 lg:right-4 2xl:top-8 2xl:right-8  z-10"
                />
              ))}
              {nodeOf(pd?.is_unofficial && (
                <Image
                  src={"/unofficial-iconn.webp"}
                  alt="warranty logo"
                  width={120}
                  height={120}
                  className="w-25 lg:w-[100px] 2xl:w-[120px] absolute top-0 right-4 lg:top-4 lg:right-4 2xl:top-8 2xl:right-8  z-10"
                />
              ))}
              {nodeOf(pd?.is_chinese && (
                <Image
                  src={"/Chinese.svg"}
                  alt="warranty logo"
                  width={120}
                  height={120}
                  className="w-25 lg:w-[100px] 2xl:w-[120px] absolute top-0 right-4 lg:top-4 lg:right-4 2xl:top-8 2xl:right-8  z-10"
                />
              ))}
              {nodeOf((pd?.is_refurbished || pd?.is_Refurbished) && (
                <Image
                  src={"/Refurbish.webp"}
                  alt="warranty logo"
                  width={120}
                  height={120}
                  className="w-25 lg:w-[100px] 2xl:w-[120px] absolute top-0 right-4 lg:top-4 lg:right-4 2xl:top-8 2xl:right-8  z-10"
                />
              ))}
              <div
                className="relative w-full aspect-square mt-4 lg:mt-0 px-6 pb-6 pt-12 md:pt-16 lg:px-6 lg:pb-4 lg:pt-20 xl:px-12 xl:pb-8 xl:pt-28 2xl:px-20 2xl:pb-12 2xl:pt-32 transition-all duration-300"
                onMouseEnter={gallery.pause}
                onMouseLeave={gallery.resume}
              >
                <div className={`${styles.imageContainer} relative w-full h-full xl:p-4`}>
                  {!mainImageLoaded && <div className="skeleton absolute inset-0 rounded-none" />}
                  <Image
                    ref={mainImageRef}
                    src={mainImageSrc}
                    alt={str(mainSlide?.alt || fieldsOf(productDetails).product_name) ?? ""}
                    width={1000}
                    height={1000}
                    priority
                    fetchPriority="high"
                    onLoad={() => setMainImageLoaded(true)}
                    className={`w-full h-full object-contain transition-opacity duration-300 ease-in-out ${mainImageLoaded ? "opacity-100" : "opacity-0"}`}
                  />
                  <div className={styles.lightSweep}></div>
                </div>
                {/* Prev / next — only when the variant has more than one image */}
                {gallerySlides.length > 1 && (
                  <>
                    <button
                      type="button"
                      aria-label="Previous image"
                      onClick={gallery.prev}
                      className="absolute left-2 lg:left-4 top-1/2 -translate-y-1/2 z-20 w-8 h-8 lg:w-10 lg:h-10 rounded-full bg-white/90 hover:bg-white text-gray-800 shadow-md flex items-center justify-center cursor-pointer"
                    >
                      <ChevronLeft className="w-4 h-4 lg:w-5 lg:h-5" />
                    </button>
                    <button
                      type="button"
                      aria-label="Next image"
                      onClick={gallery.next}
                      className="absolute right-2 lg:right-4 top-1/2 -translate-y-1/2 z-20 w-8 h-8 lg:w-10 lg:h-10 rounded-full bg-white/90 hover:bg-white text-gray-800 shadow-md flex items-center justify-center cursor-pointer"
                    >
                      <ChevronRight className="w-4 h-4 lg:w-5 lg:h-5" />
                    </button>
                  </>
                )}
              </div>
              <div className="w-full max-w-full mt-8 lg:mt-0 overflow-x-auto pb-4 scroll-smooth px-4">
                <div className="flex justify-center items-start gap-3 sm:gap-4 flex-nowrap w-max mx-auto pt-1">
                  {mapOpt(pd?.images, (item, i) => {
                    const colorName = rec(rec(item)?.attribute)?.color || rec(item)?.color || rec(rec(item)?.attribute)?.name || "";
                    const imagePath = rec(item)?.image_path;
                    const isSelected = activeIndex === i;
                    return (
                      <div key={i} onClick={() => setActiveIndex(i)} className="group flex flex-col items-center gap-1.5 cursor-pointer flex-shrink-0" title={str(colorName)}>
                        <div
                          className={`w-14 h-14 sm:w-16 sm:h-16 flex-shrink-0 rounded-xl p-1.5 transition-all bg-white flex items-center justify-center border ${
                            isSelected ? "border-secondary ring-2 ring-secondary/25 shadow-xs scale-105" : "border-slate-200/90 hover:border-slate-400 shadow-2xs"
                          }`}
                        >
                          <Image
                            src={MEDIA_URL_PREFIXES.some((prefix) => includesOpt(imagePath, prefix)) ? str(imagePath) ?? "" : "/placeholder.jpg"}
                            alt={str(colorName || pd?.product_name || "product") ?? ""}
                            width={64}
                            height={64}
                            className="object-contain w-full h-full"
                          />
                        </div>
                        {Boolean(colorName) && (
                          <span
                            className={`text-[10px] sm:text-[11px] leading-tight text-center max-w-[72px] sm:max-w-[80px] line-clamp-2 transition-colors ${
                              isSelected ? "font-bold text-secondary" : "font-medium text-slate-600 group-hover:text-slate-900"
                            }`}
                          >
                            {nodeOf(colorName)}
                          </span>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* RIGHT SIDE: VARIANTS */}
            <div className="order-3 flex flex-col gap-3 pt-4 lg:pt-0 px-4 lg:px-8 lg:bg-dark rounded-br-[40px]">
              {/* shipping and view count */}
              <div className="hidden relative lg:flex gap-2 lg:gap-3 w-full">
                {/* Viewers Card - Took 50% width */}
                <div className="w-[50%] bg-white lg:bg-[#e4ecea] flex px-2 2xl:px-4 py-2 2xl:py-3 gap-2 lg:gap-3 items-center rounded-xl lg:rounded-2xl">
                  <div className="w-6 lg:w-8 2xl:w-9 shrink-0 text-indigo-500">
                    <Image src={"/product-details/view-icon.svg"} alt="tuck image" width={400} height={400} className="w-full"></Image>
                  </div>
                  <span className="text-[10px] 2xl:text-xs font-semibold text-gray-700">{nodeOf(pd?.total_visit)} peoples are viewing this product</span>
                </div>

                {/* Shipping Details Component - Took perfect 50% width */}
                <div className="w-[50%] ">
                  <ShippingDetails />
                </div>
              </div>
              {/* variants for desktop */}
              <div className="w-full bg-[#e4ecea] z-10 rounded-xl lg:rounded-2xl p-2.5 sm:p-3 lg:p-2.5 2xl:p-3 hidden lg:flex flex-col text-gray-700 lg:h-[210px] 2xl:h-[245px]">
                {/* Header: Label and Logo / Icon for Variants */}
                <div className="flex items-center justify-between gap-2.5 mb-2 lg:mb-1.5 2xl:mb-2 shrink-0">
                  <div className="flex items-center gap-2 min-w-0">
                    <div className="w-6 h-6 2xl:w-7 2xl:h-7 rounded-lg bg-secondary/15 text-secondary flex items-center justify-center shrink-0">
                      <Layers className="w-3.5 h-3.5 2xl:w-4 2xl:h-4 text-secondary stroke-[2.2]" />
                    </div>
                    <span className="text-xs sm:text-sm 2xl:text-base font-bold text-gray-900 tracking-tight whitespace-nowrap">Variants</span>
                  </div>

                  {nodeOf(sv?.attribute_value && (
                    <span className="text-[10px] 2xl:text-xs font-semibold px-2 py-0.5 rounded-md bg-secondary/10 text-secondary truncate max-w-[140px]">{nodeOf(sv.attribute_value)}</span>
                  ))}
                </div>

                <div
                  ref={variantContainerDesktopRef}
                  className="flex-1 min-h-0 grid grid-cols-2 items-start content-start gap-1.5 overflow-y-auto no-scrollbar [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
                >
                  {sortVariantsByStorage(availableVariants.filter((v) => attrIdOf(v) === currentActiveColorId)).map((item) => (
                    <div
                      key={idKey(item)}
                      data-id={fieldsOf(item).id}
                      onClick={() => handleVariantClick(item)}
                      className={`flex items-center justify-between text-center  text-[10px] font-medium p-1.5 rounded-lg  transition-all cursor-pointer break-all border border-secondary
                        ${sv?.id === fieldsOf(item).id ? "bg-secondary " : "bg-transparent   text-gray-800 "}`}
                    >
                      {/* <span className="w-full px-1">{item?.attribute_value}</span> */}
                      <div className="flex gap-1">
                        <div className="w-12 p-0.5 flex justify-center items-center bg-[#D9D9D9] rounded-md">
                          <Image src={mediaSrc(rec(rec(item)?.attribute)?.image)} alt="variant image" width={150} height={150} className=""></Image>
                        </div>
                        <div className="flex gap-1 flex-wrap ">
                          {mapList(rec(item)?.attribute_values, (i) => (
                            <span key={idKey(i)} className="bg-[#D9D9D9] py-1 px-1.5 rounded-md whitespace-nowrap flex-1/3 ">
                              <span>{nodeOf(rec(i)?.value)}</span>
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
              <div className="flex items-center justify-end whitespace-nowrap lg:hidden">
                {/* Wishlist Button - Mobile */}
                <button
                  type="button"
                  onClick={handleWishlist}
                  disabled={wishlistAdding}
                  className="ml-auto flex items-center justify-center gap-2 rounded-xl bg-gradient-to-br from-[#efb71e] to-[#c9952c] px-3 py-2 text-white shadow-sm transition-opacity active:scale-95 disabled:cursor-not-allowed disabled:opacity-70"
                >
                  <div className={wishlistAdding ? "opacity-50" : ""}>
                    <Image src="/product-details/wishlist.svg" alt="Wishlist icon" width={32} height={32} className={`aspect-square w-6 ${wishlistAdded ? "animate-pulse" : ""}`} />
                  </div>
                  <span className="text-sm font-semibold">{wishlistAdding ? "..." : wishlistAdded ? "Added!" : "Wishlist"}</span>
                </button>
              </div>
              {nodeOf(pd?.short_description && (
                <div className="lg:hidden text-gray-600 text-sm border border-gray-300 rounded-xl p-3 ">
                  <span className="inline-block text-xs py-2 px-3 mb-3 bg-gray-100 rounded-lg">Key Features</span>
                  <div
                    className="text-xs rendered-html"
                    dangerouslySetInnerHTML={{
                      __html: formatHtml(pd?.short_description),
                    }}
                  ></div>
                </div>
              ))}
              <div className="space-y-2 lg:space-y-3">
                {/* shipping and view count */}
                <div className="lg:hidden relative flex gap-2 lg:gap-3 w-full">
                  {/* Viewers Card - Took 50% width */}
                  <div className="w-[50%] bg-white lg:bg-[#e4ecea] flex px-2 2xl:px-4 py-2 2xl:py-3 gap-2 lg:gap-3 items-center rounded-xl lg:rounded-2xl">
                    <div className="w-6 lg:w-8 2xl:w-9 shrink-0 text-indigo-500">
                      <Image src={"/product-details/view-icon.svg"} alt="tuck image" width={400} height={400} className="w-full"></Image>
                    </div>
                    <span className="text-[10px] 2xl:text-xs font-semibold text-gray-700">{nodeOf(pd?.total_visit)} peoples are viewing this product</span>
                  </div>

                  {/* Shipping Details Component - Took perfect 50% width */}
                  <div className="w-[50%] ">
                    <ShippingDetails />
                  </div>
                </div>
                <TekzoCareCard careData={pd?.cares} selectedVariant={selectedVariant} selectedCare={selectedTekzoCare} onCareSelect={setSelectedTekzoCare}></TekzoCareCard>
                {/* Exchange and Rating Cards */}
                <ProductRatingReviewsCards productDetails={productDetails} />
                {/* buy now button - Mobile */}
                {!isStockOut ? (
                  <div className="lg:hidden grid grid-cols-1 md:grid-cols-2 gap-2 lg:gap-4">
                    <button
                      onClick={handleBuyNow}
                      disabled={buyingNow}
                      className="bg-secondary text-white py-3 text-sm font-semibold transition-all active:translate-y-0.5 rounded-xl flex items-center justify-center disabled:opacity-70"
                    >
                      {buyingNow ? "Processing..." : sv?.is_prebook || pd?.is_prebook ? `${preOrderLabel} (${String(fieldsOf(productDetails).booking_amount || 0)}৳)` : "Buy Now"}
                    </button>

                    <button
                      onClick={handleAddToCart}
                      disabled={addingToCart || isAdded}
                      className="relative rounded-xl bg-primary overflow-hidden transition-all active:translate-y-0.5 w-full group disabled:opacity-70 flex"
                    >
                      <div className=" rounded-[11px] w-full py-3 flex justify-center items-center relative">
                        <span className="font-semibold text-sm text-white">{addingToCart ? "Adding..." : isAdded ? "Added!" : "Add to Bag"}</span>
                      </div>
                    </button>
                  </div>
                ) : (
                  <div className="lg:hidden">
                    <button type="button" disabled aria-disabled="true" className="w-full bg-gray-300 text-gray-600 py-3 rounded-xl font-semibold text-sm cursor-not-allowed flex items-center justify-center">
                      {isUpcoming ? "Coming Soon" : "Stock Out"}
                    </button>
                  </div>
                )}

                {/* Share Details - Mobile (after Buy Now & Add to Bag) */}
                <div className="lg:hidden pt-1">
                  <ShareDetails selectedVariant={selectedVariant} quantity={quantity} supportPhone={supportPhone} />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="">
        <DynamicPills productDetails={productDetails} reviewsData={reviewsData} supportPhone={supportPhone} activeTab={activePillTab} setActiveTab={setActivePillTab} />
      </div>

      {/* Server-rendered slot (e.g. Quick Answers) shown above Related Products */}
      {afterDetails}

      <RelatedProducts relatedProductsData={relatedProductsData} />
      <div className="h-20 lg:h-24 w-full" />
      <StickyBottomBar
        productDetails={productDetails}
        companySetting={activeCompanySetting}
        selectedVariant={selectedVariant}
        quantity={quantity}
        onIncrement={handleIncrement}
        onDecrement={handleDecrement}
        onAddToCart={handleAddToCart}
        onBuyNow={handleBuyNow}
        addingToCart={addingToCart}
        isAdded={isAdded}
        buyingNow={buyingNow}
        selectedTekzoCare={selectedTekzoCare}
        selectedGiftId={selectedGiftId}
        onGiftSelect={setSelectedGiftId}
      />
    </div>
  );
}
