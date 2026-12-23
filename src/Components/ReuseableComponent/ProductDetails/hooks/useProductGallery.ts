import { useState, useRef, useMemo, useEffect } from "react";
import { rec, itemOpt } from "@/lib/json";
import { buildVariantSlides, resolveImageSrc } from "@/utils/variantImages";
import useAutoSlide from "@/hooks/useAutoSlide";
import type { JsonRecord } from "@/types/json";
import type { useVariantSelection } from "@/Components/ReuseableComponent/ProductDetails/hooks/useVariantSelection";

type UseProductGalleryParams = Pick<
  ReturnType<typeof useVariantSelection>,
  | "activeIndex" | "selectedVariant" | "sv"
> & {
  pd: JsonRecord | undefined;
};

export function useProductGallery({ pd, activeIndex, selectedVariant, sv }: UseProductGalleryParams) {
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

  return {
    gallery, mainImageLoaded, mainImageRef, mainImageSrc, mainSlide, setMainImageLoaded,
    gallerySlides,
  };
}
