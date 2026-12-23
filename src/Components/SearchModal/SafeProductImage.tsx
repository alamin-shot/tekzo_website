"use client";

import Image from "next/image";
import type { ComponentProps } from "react";
import { useSafeProductImage } from "@/Components/SearchModal/SafeProductImage/hooks/useSafeProductImage";

// next/image that falls back to the placeholder if the source fails to load
// (deleted file, broken CDN object). Remembers which src failed so a new
// product in the same slot gets a fresh attempt.
export default function SafeProductImage({ src, alt, ...props }: ComponentProps<typeof Image>) {
  const { current, setFailedSrc } = useSafeProductImage({ src });

  return <Image {...props} src={current} alt={alt ?? ""} onError={() => setFailedSrc(src)} />;
}
