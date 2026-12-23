import CardMain from "@/Components/ReuseableComponent/CardMain";
import { idKey, nodeOf } from "@/lib/render";
import { rec, lowerOpt } from "@/lib/json";
import Pagination from "@/Components/Shop/Pagination";
import type { useRefurbishedSlugDetail } from "@/Components/Refurbished/RefurbishedSlugDetail/hooks/useRefurbishedSlugDetail";

type ProductGridProps = Pick<ReturnType<typeof useRefurbishedSlugDetail>, "filteredProducts"> & {
  pagination: unknown;
  currentPage: number;
};

export default function ProductGrid({ filteredProducts, pagination, currentPage }: ProductGridProps) {
  return (
    <>
      <div className="grid grid-cols-2 lg:grid-cols-4 my-gap my-my">
        {filteredProducts.map((product) => (
          <CardMain
            key={idKey(product)}
            product={product}
            name={rec(product)?.product_name || rec(product)?.name}
            category={rec(rec(product)?.category)?.name || rec(rec(product)?.brand)?.name || "Smartphone"}
            categoryLink={lowerOpt(rec(rec(product)?.category)?.slug) || lowerOpt(rec(rec(product)?.brand)?.slug) || "smartphones"}
            badge={rec(product)?.product_badge || "Refurbished"}
            currentPrice={rec(product)?.final_price}
            originalPrice={rec(product)?.regular_price}
            discount={rec(product)?.discount_amount}
            discountPercentage={rec(product)?.discount_label}
            discountAmount={rec(product)?.discount_amount}
            rating={rec(product)?.rating || rec(product)?.avg_rating || 5}
            image={rec(product)?.product_image}
            link={rec(product)?.slug}
            isStock={rec(product)?.is_stock}
            from={"refurbished-smartphones"}
            categoryPageName={rec(rec(product)?.brand)?.name || rec(rec(product)?.category)?.name}
            categoryPageLink={rec(rec(product)?.brand)?.slug || rec(rec(product)?.category)?.slug}
          />
        ))}
      </div>

      {/* Pagination */}
      {nodeOf(pagination && (
        <Pagination
          shopProducts={{ pagination }}
          currentPage={currentPage}
        />
      ))}
    </>
  );
}
