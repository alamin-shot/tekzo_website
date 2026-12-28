import type { JsonRecord } from "@/types/json";
import CardMain from "@/Components/ReuseableComponent/CardMain";
import { rec } from "@/lib/json";

/** The site's product card, filled from a /category-products product. */
export default function CategoryCard({ product }: { product: JsonRecord }) {
  const brand = rec(product.brand);
  return (
    <CardMain
      product={product}
      name={product.name}
      category={product.category}
      currentPrice={product.final_price}
      originalPrice={product.regular_price}
      discountPercentage={product.discount_label}
      image={product.product_image}
      link={product.slug}
      isStock={product.is_stock}
      from="categories"
      categoryPageName={brand?.name}
      categoryPageLink={brand?.slug}
    />
  );
}
