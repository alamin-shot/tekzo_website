import {
  someOpt,
  attrIdOf,
  isInStockVariant,
  includesStrict,
} from "@/Components/ReuseableComponent/CartModal/cartModal.helpers";
import { keyFrom, str } from "@/lib/render";
import Image from "next/image";
import { MEDIA_URL_PREFIXES } from "@/utils/variantImages";
import type { CartColorOption } from "@/types/props/product";
import type { JsonRecord } from "@/types/json";

interface ColorPickerProps {
  colors: CartColorOption[];
  pdx: JsonRecord | undefined;
  handleSelectColor: (colorId: unknown) => void;
  selectedColorId: unknown;
}

export default function ColorPicker({ colors, pdx, handleSelectColor, selectedColorId }: ColorPickerProps) {
  return (
    <div className="space-y-3 mt-2">
      <p className="text-sm font-medium">Choose Color</p>
      <div className="flex flex-wrap gap-2">
        {colors.map((color) => {
          const hasStock = someOpt(
            pdx?.variants,
            (v) =>
              attrIdOf(v) === color.id &&
              isInStockVariant(v),
          );
          return (
            <button
              key={keyFrom(color.id)}
              onClick={() => handleSelectColor(color.id)}
              className={`flex items-center gap-2 px-3 py-2 rounded-md border cursor-pointer ${
                              selectedColorId === color.id
                                ? "border-orange-500 bg-white shadow-sm"
                                : hasStock
                                  ? "border-gray-300 bg-white"
                                  : "border-gray-200 bg-gray-100 opacity-60"
                            }`}
            >
              <Image
                // src={color.image}
                src={
                  MEDIA_URL_PREFIXES.some((prefix) => includesStrict(color?.image, prefix))
                    ? str(color?.image) ?? ""
                    : "/placeholder.jpg"
                }
                alt={str(color.color) ?? ""}
                width={40}
                height={40}
                className="object-cover"
              />
            </button>
          );
        })}
      </div>
    </div>
  );
}
