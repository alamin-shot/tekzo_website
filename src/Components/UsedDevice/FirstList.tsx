import CardMain from "@/Components/ReuseableComponent/CardMain";
import { idKey } from "@/lib/render";
import { rec, lowerOpt } from "@/lib/json";

interface FirstListProps {
  firstHalf: unknown[];
}

export default function FirstList({ firstHalf }: FirstListProps) {
  return (
    <div className="grid grid-cols-2 @3xl:grid-cols-3 @5xl:grid-cols-4 my-gap ">
      {firstHalf.map((product) => (
        <CardMain
          key={idKey(product)}
          product={product}
          name={rec(product)?.product_name}
          category={rec(rec(product)?.category)?.name}
          categoryLink={lowerOpt(rec(rec(product)?.category)?.slug)}
          currentPrice={rec(product)?.final_price}
          originalPrice={rec(product)?.regular_price}
          discountPercentage={rec(product)?.discount_label}
          rating={Number(rec(product)?.total_review) > 0 ? rec(product)?.total_review : ""}
          image={rec(product)?.product_image}
          link={rec(product)?.slug}
          isStock={rec(product)?.is_stock}
          from={"preOwned"}
          quantity={rec(product)?.total_pre_owned}
          priceRange={rec(product)?.price_range}
        />
      ))}
    </div>
  );
}
