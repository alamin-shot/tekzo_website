"use client";

import React, { useMemo } from "react";
import CardMain from "../ReuseableComponent/CardMain";
import type { ShopProductsProps } from "@/types/props/shop";
import { lowerOpt, rec, spreadList } from "@/lib/json";
import { idKey } from "@/lib/render";

const ShopProducts = ({ shopProducts }: ShopProductsProps) => {
  // The API returns the list already sorted (sold-out last on price sorts):
  // re-sorting here would mix sold-out items back in.
  const data = rec(shopProducts)?.data;
  const sortedProducts = useMemo(() => (data ? spreadList(data) : []), [data]);

  return (
    <div className="">
      <div className="grid grid-cols-2 @3xl:grid-cols-3 @5xl:grid-cols-4 my-gap my-my">
        {sortedProducts?.map((product) => (
          <CardMain
            key={idKey(product)}
            product={product}
            name={rec(product)?.product_name}
            category={rec(rec(product)?.category)?.name}
            categoryLink={lowerOpt(rec(rec(product)?.category)?.slug)}
            badge={rec(product)?.product_badge}
            currentPrice={rec(product)?.final_price}
            originalPrice={rec(product)?.regular_price}
            discount={rec(product)?.discount_amount}
            discountPercentage={rec(product)?.discount_label}
            discountAmount={rec(product)?.discount_amount}
            rating={rec(product)?.rating}
            image={rec(product)?.product_image}
            link={rec(product)?.slug}
            isStock={rec(product)?.is_stock}
          ></CardMain>
        ))}
      </div>
    </div>
  );
};

export default ShopProducts;
