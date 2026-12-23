"use client";

import type { ProductSpecsProps } from "@/types/props/product";
import { fieldsOf, mapList } from "@/lib/json";
import { idKey } from "@/lib/render";
import { nameKey } from "@/Components/UsedDevice/UsedDeviceProductDetails/ProductDetails/ProductSpecs/productSpecs.helpers";
import ProductSpecsTable from "@/Components/UsedDevice/UsedDeviceProductDetails/ProductDetails/ProductSpecs/ProductSpecsTable";
import { useProductSpecs } from "@/Components/UsedDevice/UsedDeviceProductDetails/ProductDetails/ProductSpecs/hooks/useProductSpecs";

const ProductSpecs = ({ productSpecs }: ProductSpecsProps) => {
  // Use productSpecs if available, otherwise fallback to empty array
  const data = productSpecs || [];

  const { openSections, toggleSection } = useProductSpecs({ productSpecs });

  return (
    <div className="space-y-4 font-sans text-gray-800">
      {mapList(data, (entry) => {
        // Use section.name from your JSON structure
        const section = fieldsOf(entry);
        const isOpen = !!openSections[nameKey(entry)];

        return (
          <ProductSpecsTable
            key={idKey(entry)}
            entry={entry}
            toggleSection={toggleSection}
            isOpen={isOpen}
            section={section}
          />
        );
      })}
    </div>
  );
};

export default ProductSpecs;
