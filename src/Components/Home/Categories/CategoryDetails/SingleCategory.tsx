"use client";
import React from "react";
import Image from "next/image";
import Breadcrumbs from "@/Components/ReuseableComponent/Breadcrumbs";
import CategoryProducts from "./CategoryProducts";
import { MdVerified } from "react-icons/md";
import CatalogFilterBar from "@/Components/Catalog/CatalogFilterBar";
import type { SingleCategoryProps } from "@/types/props/shop";
import { rec } from "@/lib/json";
import { nodeOf, str } from "@/lib/render";

// Brand and category listing pages. The category / brand tab walls and the
// separate search + Filter strip were replaced by the centralized
// CatalogFilterBar: a brand page filters by category, a category page by brand
// (the only cross-filter each endpoint accepts), plus search, stock, price, sort.
const SingleCategory = ({ product, fromCategory, pagination, currentPage }: SingleCategoryProps) => {
  const info = rec(product);

  return (
    <div>
      <Breadcrumbs />
      <header className="w-full">
        <div className="flex flex-col xl:flex-row xl:items-center justify-between gap-6">
          <div className="flex items-center gap-3 lg:gap-5">
            {/* Logo */}
            <div className="w-17 h-17 lg:w-26 lg:h-26 p-2 shrink-0 rounded-full border-2 lg:border-4 border-gray-200 flex items-center justify-center overflow-hidden bg-gray-50">
              {nodeOf(info?.logo && (
                <Image
                  src={str(info.logo) ?? ""}
                  alt={str(info.name || "Product Logo") ?? ""}
                  width={60}
                  height={60}
                  className="object-contain w-12 h-12 lg:w-17 lg:h-17"
                />
              ))}
            </div>

            <div className="lg:space-y-2.5">
              <div>
                <h1 className="text-lg lg:text-xl xl:text-2xl font-semibold text-gray-700 capitalize flex gap-3 items-center">
                  {nodeOf(info?.name)}
                  <MdVerified className="text-blue-500" />
                </h1>
                <p className="mt-px italic text-xs font-medium uppercase tracking-widest text-slate-500">
                  {nodeOf(info?.tagline)}
                </p>
                {nodeOf((info?.android_app || info?.ios_app) && (
                  <div className="flex gap-2 mt-2">
                    {nodeOf(info?.android_app && (
                      <a href={str(info.android_app)} target="_blank" rel="noopener noreferrer" className="inline-block">
                        <Image src="/play-store.png" alt={`Get ${String(info?.name)} on Google Play`} width={4000} height={3000} className="object-contain w-20 lg:w-25 h-auto" />
                      </a>
                    ))}
                    {nodeOf(info?.ios_app && (
                      <a href={str(info.ios_app)} target="_blank" rel="noopener noreferrer" className="inline-block">
                        <Image src="/app-store.png" alt={`Download ${String(info?.name)} on the App Store`} width={4000} height={3000} className="object-contain w-20 lg:w-25 h-auto" />
                      </a>
                    ))}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </header>
      <CatalogFilterBar
        brands={fromCategory ? info?.brands : undefined}
        categories={fromCategory ? undefined : info?.categories}
        searchPlaceholder={`Search ${str(info?.name) ?? "products"}…`}
      />
      <CategoryProducts
        fromCategory={fromCategory}
        product={product}
        pagination={pagination}
        currentPage={currentPage}
      />
    </div>
  );
};

export default SingleCategory;
