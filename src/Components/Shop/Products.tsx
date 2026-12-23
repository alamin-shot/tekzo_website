"use client";

import Loader from "../Loader/Loader";
import CardMain from "../ReuseableComponent/CardMain";
import type { ProductsProps } from "@/types/props/shop";
import { mapList, rec, sliceOf } from "@/lib/json";
import { idKey } from "@/lib/render";
import { useProducts } from "@/Components/Shop/Products/hooks/useProducts";

const Products = ({ link }: ProductsProps) => {
  const { loading, products } = useProducts();

  // 3. Conditional Rendering
  if (loading) {
    return (
      <div className="flex justify-center items-center min-h-[400px]">
        <Loader />
      </div>
    );
  }

  // handle add to cart button action
  const handleClick = (product: unknown) => {
    // code here
  };
  return (
    <div className="grid grid-cols-2 lg:grid-cols-4 my-gap my-my">
      {mapList(sliceOf(products, 0, 4), (product) => (
        <CardMain
          key={idKey(product)}
          product={product}
          name={rec(product)?.product_name}
          discountPrice={rec(product)?.discount_price}
          currentPrice={rec(product)?.final_price}
          originalPrice={rec(product)?.regular_price}
          discount={rec(product)?.discount_amount}
          discountPercentage={rec(product)?.discount_label}
          discountAmount={rec(product)?.discount_amount}
          rating={rec(product)?.rating}
          image={rec(product)?.product_image}
          link={rec(product)?.slug}
        ></CardMain>
      ))}
    </div>
  );
};

export default Products;
