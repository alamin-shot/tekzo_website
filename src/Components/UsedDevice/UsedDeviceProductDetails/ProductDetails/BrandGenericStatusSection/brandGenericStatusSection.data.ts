import type { useProductDetails } from "@/Components/UsedDevice/UsedDeviceProductDetails/ProductDetails/hooks/useProductDetails";
import React from "react";

export interface BrandGenericStatusSectionProps {
  productDetailsState: ReturnType<typeof useProductDetails>;
  productDetails: {};
  selectedVariant: {};
  supportPhone: unknown;
  afterDetails: React.ReactNode;
  relatedProducts: unknown;
}
