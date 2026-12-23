import { nodeOf } from "@/lib/render";
import { localeOpt, rec } from "@/lib/json";
import ColorPicker from "@/Components/ReuseableComponent/CartModal/ColorPicker";
import VariantSelect from "@/Components/ReuseableComponent/VariantSelect";
import { isInStockVariant } from "@/Components/ReuseableComponent/CartModal/cartModal.helpers";
import QuantityPicker from "@/Components/ReuseableComponent/CartModal/QuantityPicker";
import type { JsonRecord } from "@/types/json";
import type { CartColorOption } from "@/types/props/product";

interface CartModalDetailsProps {
  pdx: JsonRecord | undefined;
  name: unknown;
  sv: JsonRecord | undefined;
  currentPrice: unknown;
  colors: CartColorOption[];
  handleSelectColor: (colorId: unknown) => void;
  selectedColorId: unknown;
  variantOptions: unknown[];
  handleSelectVariant: (variantId: string) => void;
  handleQuantity: (direction: "down" | "up") => void;
  isOutOfStock: boolean;
  quantity: number;
}

export default function CartModalDetails({
  pdx,
  name,
  sv,
  currentPrice,
  colors,
  handleSelectColor,
  selectedColorId,
  variantOptions,
  handleSelectVariant,
  handleQuantity,
  isOutOfStock,
  quantity,
}: CartModalDetailsProps) {
  return (
    <div className="md:col-span-6 space-y-4">
      <h2 className="text-2xl md:text-4xl font-bold">
        {nodeOf(pdx?.product_name || name)}
      </h2>
      <p className="text-xl md:text-2xl font-semibold">
        ৳{" "}
        {nodeOf(localeOpt(sv?.final_price) ||
          currentPrice)}
      </p>
      <p className="text-sm text-gray-500">
        Brand: {nodeOf(rec(pdx?.brand)?.name || "N/A")}
      </p>

      <ColorPicker
        colors={colors}
        pdx={pdx}
        handleSelectColor={handleSelectColor}
        selectedColorId={selectedColorId}
      />

      <div className="flex flex-col gap-2">
        <label className="text-sm font-semibold text-gray-700">
          Choose Variant
        </label>
        <VariantSelect
          label="Choose Variant"
          variants={variantOptions}
          selectedId={String(sv?.id || "")}
          isInStock={isInStockVariant}
          onSelect={handleSelectVariant}
        />
      </div>

      {/* Quantity */}

      <QuantityPicker
        handleQuantity={handleQuantity}
        isOutOfStock={isOutOfStock}
        quantity={quantity}
      />
    </div>
  );
}
