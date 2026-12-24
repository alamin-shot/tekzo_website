import CardMain from "@/Components/ReuseableComponent/CardMain";
import { rec } from "@/lib/json";

/** The site's product card, filled from a /flash-sales product. */
export default function DealProductCard({ product }: { product: unknown }) {
  const p = rec(product);
  const category = rec(p?.category);
  return (
    <CardMain
      product={product}
      name={p?.product_name}
      category={category?.name}
      categoryLink={category?.slug}
      badge={p?.badge}
      currentPrice={p?.final_price}
      originalPrice={p?.regular_price}
      discountPercentage={p?.discount_label}
      discountAmount={p?.discount_amount}
      rating={p?.rating}
      image={p?.product_image}
      link={p?.slug}
      isStock={p?.is_stock}
      productData={product}
      from="flash-sale"
    />
  );
}
