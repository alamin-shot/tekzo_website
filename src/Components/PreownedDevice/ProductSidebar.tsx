"use client";

import Image from "next/image";
import type { ProductSidebarProps } from "@/types/props/product";
import { fieldsOf, itemAt, itemOpt, lengthStrict, mapOpt, rec } from "@/lib/json";
import { idKey, nodeOf, str } from "@/lib/render";
import { mediaSrc } from "@/lib/media";
import { useProductSidebar } from "@/Components/PreownedDevice/ProductSidebar/hooks/useProductSidebar";

export default function ProductSidebar({ products }: ProductSidebarProps) {
  useProductSidebar({ products });

  if (!products || lengthStrict(products) === 0) {
    return (
      <aside className="w-full lg:w-[400px] xl:w-[440px] shrink-0 lg:border-r border-gray-100 sticky top-0 left-0">
        <div className="lg:p-5 lg:pr-7">
          <div className="text-center py-10">
            <p className="text-gray-500">Loading product information...</p>
          </div>
        </div>
      </aside>
    );
  }

  const product = rec(itemAt(products, 0));
  const isOutOfStock = product?.stock === false || product?.stock === 0;
  return (
    <aside className="w-full lg:w-[400px] xl:w-[440px] shrink-0  lg:border-r border-gray-100 sticky top-0 left-0">
      <div className="lg:p-5 lg:pr-7">
        <h1 className="text-2xl xl:text-4xl font-extrabold text-gray-900 leading-[1.1] mb-5">
          {nodeOf(product?.product_name || "iPhone 15 Pro Max")}
        </h1>

        {/* Main photo */}
        <div className="relative bg-gray-50 border border-gray-100 rounded-2xl aspect-4/5 overflow-hidden mb-3 group">
          <span className="absolute top-3 left-3 z-10 bg-secondary text-white text-[9px] font-bold px-2.5 py-1 rounded-full tracking-widest uppercase">
            Pre-Owned
          </span>
          <Image
            src={mediaSrc(product?.product_image || "/placeholder.jpg")}
            alt={str(product?.product_name || "Product") ?? ""}
            fill
            sizes="(max-width: 768px) 100vw, 50vw"
            className="object-cover group-hover:scale-105 transition-transform duration-300"
          />
        </div>

        {/* Specifications Grid */}
        <div className="grid grid-cols-2 gap-3 mb-4">
          {mapOpt(product?.specifications, (section) => {
            // `section.group_values?.[0]` (throws for a null section, as before)
            const firstRaw = itemOpt(fieldsOf(section).group_values, 0);

            if (!firstRaw) return null;
            const firstItem = rec(firstRaw);

            return (
              <div
                key={idKey(section)}
                className="bg-gray-50/50 border border-gray-100 rounded-xl p-3 flex flex-col justify-center cursor-pointer"
                title={str(firstItem?.details)}
              >
                <span className="text-[10px] font-bold text-gray-400 uppercase tracking-tight mb-0.5">
                  {nodeOf(firstItem?.name)}
                </span>
                <span className="text-[13px] font-bold text-gray-700 truncate ">
                  {nodeOf(firstItem?.details)}
                </span>
              </div>
            );
          })}
        </div>

        <div className="h-px bg-gray-100" />
      </div>
    </aside>
  );
}
