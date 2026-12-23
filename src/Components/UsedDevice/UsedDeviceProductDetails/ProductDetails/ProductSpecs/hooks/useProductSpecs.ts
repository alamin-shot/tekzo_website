import { useState } from "react";
import type { OpenSectionMap } from "@/types/props/product";
import { mapList } from "@/lib/json";
import { nameKey } from "@/Components/UsedDevice/UsedDeviceProductDetails/ProductDetails/ProductSpecs/productSpecs.helpers";

interface UseProductSpecsParams {
  productSpecs: unknown;
}

export function useProductSpecs({ productSpecs }: UseProductSpecsParams) {
  // Initialize state by creating an object where every section name is a key set to true
  const [openSections, setOpenSections] = useState<OpenSectionMap>(() => {
    if (!productSpecs) return {};
    return Object.fromEntries(
      mapList(productSpecs, (section) => [nameKey(section), true]),
    );
  });

  const toggleSection = (title: string) => {
    setOpenSections((prev) => ({
      ...prev,
      [title]: !prev[title],
    }));
  };

  return { openSections, toggleSection };
}
