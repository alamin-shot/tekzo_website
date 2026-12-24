"use client";

import React from "react";
import SplitStart from "@/Components/ReuseableComponent/SplitStart";
import CardMain from "../ReuseableComponent/CardMain";
import type { ShopProductsProps } from "@/types/props/shop";
import { rec } from "@/lib/json";
import { useShopProducts } from "@/hooks/Shop/useShopProducts";
import { idKey } from "@/lib/render";

const FIRST_ROWS = 4; // a phone's first screen; the rest starts up separately

const card = (product: unknown) => (
  <CardMain
    key={idKey(product)}
    product={product}
    name={rec(product)?.product_name}
    category={rec(rec(product)?.category)?.name}
    categoryLink={rec(rec(product)?.category)?.slug}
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
);

const ShopProducts = ({ shopProducts }: ShopProductsProps) => {
  const sortedProducts = useShopProducts(shopProducts);

  return (
    <div className="">
      <div className="grid grid-cols-2 @3xl:grid-cols-3 @5xl:grid-cols-4 my-gap my-my">
        {sortedProducts?.slice(0, FIRST_ROWS).map(card)}
        <SplitStart height={2200}>{sortedProducts?.slice(FIRST_ROWS).map(card)}</SplitStart>
      </div>
    </div>
  );
};

export default ShopProducts;
