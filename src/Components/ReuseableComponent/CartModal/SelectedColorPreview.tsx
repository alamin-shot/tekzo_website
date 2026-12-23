import { nodeOf, str } from "@/lib/render";
import Image from "next/image";
import { MEDIA_URL_PREFIXES } from "@/utils/variantImages";
import { includesStrict } from "@/Components/ReuseableComponent/CartModal/cartModal.helpers";
import type { CartColorOption } from "@/types/props/product";

interface SelectedColorPreviewProps {
  isOutOfStock: boolean;
  colors: CartColorOption[];
  selectedColorId: unknown;
  selectedImage: unknown;
}

export default function SelectedColorPreview({ isOutOfStock, colors, selectedColorId, selectedImage }: SelectedColorPreviewProps) {
  return (
    <div className="md:col-span-3 hidden lg:flex lg:flex-col  lg:items-end lg:justify-end">
      <div className="text-right">
        <p className="text-xs text-gray-500">Color Selected</p>
        <p
          className={`font-medium ${isOutOfStock ? "text-red-500" : "text-blue-500"}`}
        >
          {nodeOf(colors.find((c) => c.id === selectedColorId)?.color ||
            "N/A")}
        </p>
      </div>
      <div className="relative w-16 h-20 ml-4">
        <Image
          src={
            MEDIA_URL_PREFIXES.some((prefix) => includesStrict(selectedImage, prefix))
              ? str(selectedImage) ?? ""
              : "/placeholder.jpg"
          }
          alt=""
          fill sizes="64px"
          className="object-contain"
        />
      </div>
    </div>
  );
}
