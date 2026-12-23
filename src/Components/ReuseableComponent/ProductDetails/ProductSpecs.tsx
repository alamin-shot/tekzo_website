"use client";

import type { ProductSpecsProps } from "@/types/props/product";
import { fieldsOf, lengthStrict, mapList } from "@/lib/json";
import { idKey } from "@/lib/render";
import { nameKey } from "@/Components/ReuseableComponent/ProductDetails/ProductSpecs/productSpecs.helpers";
import ProductSpecsTable from "@/Components/ReuseableComponent/ProductDetails/ProductSpecs/ProductSpecsTable";
import { useProductSpecs } from "@/Components/ReuseableComponent/ProductDetails/ProductSpecs/hooks/useProductSpecs";

const ProductSpecs = ({ productSpecs }: ProductSpecsProps) => {
  // Use productSpecs if available, otherwise fallback to empty array
  const data = productSpecs || [];

  const { openSections, toggleSection } = useProductSpecs({ productSpecs });

  // Check if there are no specifications
  if (!data || lengthStrict(data) === 0) {
    return (
      <div className="bg-[#e4ecea] rounded-xl lg:rounded-[40px] py-15 text-center text-gray-600">
        No Specification available
      </div>
    );
  }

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
