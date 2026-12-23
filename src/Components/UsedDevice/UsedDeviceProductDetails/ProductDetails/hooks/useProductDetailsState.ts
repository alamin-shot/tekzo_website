import { rec, lengthStrict, fieldsOf } from "@/lib/json";
import { useState } from "react";
import { getDefaultVariant } from "@/Components/UsedDevice/UsedDeviceProductDetails/ProductDetails/productDetails.helpers";

interface UseProductDetailsStateParams {
  productDetails: unknown;
}

export function useProductDetailsState({ productDetails }: UseProductDetailsStateParams) {
  // `pd?.x` reads; non-optional reads use fieldsOf (throws for null, as before)
  const pd = rec(productDetails);
  // `images.length > 0 ? images : product_image ? [{ image_path }] : []` (computed where it was)
  const getImagesArray = (): unknown =>
    pd?.images && Number(lengthStrict(pd.images)) > 0 ? pd.images : pd?.product_image ? [{ image_path: fieldsOf(productDetails).product_image }] : [];
  // productDetails arrives already resolved as a prop (server-fetched), so
  // selectedVariant/activeIndex can be computed synchronously on first
  // render instead of via a post-mount effect — that's what caused the
  // extra generic spinner flash after the route's own skeleton (loading.jsx)
  // already finished.
  const [selectedVariant, setSelectedVariant] = useState<unknown>(() => getDefaultVariant(productDetails));
  const sv = rec(selectedVariant);

  return { pd, sv, setSelectedVariant, selectedVariant, getImagesArray };
}
