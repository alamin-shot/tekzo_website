import type { useProductDetails } from "@/hooks/UsedDevice/UsedDeviceProductDetails/ProductDetails/useProductDetails";
import React from "react";

export interface BrandGenericStatusSectionProps {
  productDetailsState: ReturnType<typeof useProductDetails>;
  productDetails: {};
  selectedVariant: {};
  supportPhone: unknown;
  afterDetails: React.ReactNode;
  relatedProducts: unknown;
}
