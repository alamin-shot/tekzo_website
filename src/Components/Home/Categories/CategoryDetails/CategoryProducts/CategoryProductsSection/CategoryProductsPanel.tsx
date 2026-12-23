import CardMain from "@/Components/ReuseableComponent/CardMain";
import { idKey } from "@/lib/render";
import { rec, lowerOpt } from "@/lib/json";

interface CategoryProductsPanelProps {
  filteredProducts: unknown[];
  fromCategory: unknown;
}

export default function CategoryProductsPanel({ filteredProducts, fromCategory }: CategoryProductsPanelProps) {
  return (
    <div className="grid grid-cols-2 @3xl:grid-cols-3 @5xl:grid-cols-4 my-gap ">
      {filteredProducts.slice(0, 4).map((product) => (
        <CardMain
          key={idKey(product)}
          titleAs="h2"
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
          isStock={rec(product)?.is_stock}
          from={"categories"}
          brandLink={lowerOpt(rec(rec(product)?.category)?.slug)}
          brandName={rec(rec(product)?.category)?.name}
          // categoryLink={product?.category?.slug?.toLowerCase()}
          categoryLink={lowerOpt(rec(rec(product)?.brand)?.slug)}
          categoryName={rec(rec(product)?.brand)?.name}
          fromCategory={fromCategory}
        />
      ))}
    </div>
  );
}
