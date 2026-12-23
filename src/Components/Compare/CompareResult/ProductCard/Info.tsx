import Link from "next/link";
import { rec, fieldsOf } from "@/lib/json";
import { nodeOf, str } from "@/lib/render";
import Image from "next/image";
import { safeImg } from "@/Components/Compare/CompareResult/compareResult.helpers";

interface InfoProps {
  product: {};
  brandLogo: unknown;
  brandName: unknown;
  inStock: boolean;
}

export default function Info({ product, brandLogo, brandName, inStock }: InfoProps) {
  return (
    <div className="p-3 lg:p-4 2xl:p-5 flex flex-col gap-3 flex-1 ">
      {/* name */}
      <Link
        href={`/product/${String(rec(product)?.slug || "")}`}
        className="text-sm md:text-base font-semibold text-gray-900 leading-snug hover:text-secondary transition-colors line-clamp-2"
      >
        {nodeOf(rec(product)?.product_name || rec(product)?.name)}
      </Link>

      {/* brand logo + name */}
      <div className="flex items-center gap-2 ">
        {nodeOf(brandLogo && (
          <Image
            src={safeImg(brandLogo)}
            alt={str(brandName || "brand") ?? ""}
            width={48}
            height={24}
            sizes="48px"
            className="h-5 w-auto object-contain"
          />
        ))}
        {nodeOf(brandName && !brandLogo && (
          <span className="text-xs text-gray-500">{nodeOf(brandName)}</span>
        ))}
      </div>

      {/* meta row */}
      <div className="grid grid-cols-2 gap-2 text-xs text-gray-500 mt-auto">
        {nodeOf(rec(rec(product)?.category)?.name && (
          <div>
            <span className="block text-[10px] font-semibold text-gray-400 uppercase tracking-wider mb-0.5">
              Category
            </span>
            <span className="text-gray-700">{nodeOf(fieldsOf(fieldsOf(product).category).name)}</span>
          </div>
        ))}
      </div>

      {/* footer */}
      <div className="pt-3 border-t border-gray-100 flex items-center justify-between">
        <span
          className={`text-xs font-semibold px-2.5 py-1 rounded-full ${inStock ? "bg-green-50 text-green-600" : "bg-red-50 text-red-500"}`}
        >
          {inStock ? "In Stock" : "Out of Stock"}
        </span>
      </div>
    </div>
  );
}
