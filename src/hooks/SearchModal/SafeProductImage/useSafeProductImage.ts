import { useState, type ComponentProps } from "react";
import Image from "next/image";
import { PRODUCT_IMAGE_PLACEHOLDER } from "@/helpers/search/resolveProductImage";
import type { StaticImport } from "next/dist/shared/lib/get-img-props";

interface UseSafeProductImageParams {
  src: string | StaticImport;
}

export function useSafeProductImage({ src }: UseSafeProductImageParams) {
  const [failedSrc, setFailedSrc] = useState<ComponentProps<typeof Image>["src"] | null>(null);
  const current = failedSrc === src ? PRODUCT_IMAGE_PLACEHOLDER : src;

  return { current, setFailedSrc };
}
