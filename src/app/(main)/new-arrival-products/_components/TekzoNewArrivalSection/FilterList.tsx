import Filter from "@/Components/Shop/Filter";
import { totalOf, pricesOf } from "@/lib/catalogFilters";
import CardMain from "@/Components/ReuseableComponent/CardMain";
import { idKey } from "@/lib/render";
import { rec, lowerOpt } from "@/lib/json";
import Pagination from "@/Components/Shop/Pagination";
import NoProductFound from "@/Components/ReuseableComponent/NoProductFound";

interface FilterListProps {
  currentFilters: { min_price: {}; max_price: {}; sort_by: {}; brand: {}; category: {}; stock: {}; search: {}; };
  pagination: unknown;
  products: unknown[];
  displayProducts: unknown[];
  currentPage: number;
}

export default function FilterList({
  currentFilters,
  pagination,
  products,
  displayProducts,
  currentPage,
}: FilterListProps) {
  return (
    <Filter currentFilters={currentFilters} title="New arrivals" total={totalOf(pagination, products)} prices={pricesOf(products)} searchPlaceholder="Search new arrivals…">

    {/* Product Grid */}
    {displayProducts.length > 0 ? (
      <>
        <div className="grid grid-cols-2 @3xl:grid-cols-3 @5xl:grid-cols-4 my-gap my-my">
          {displayProducts.map((product) => (
            <CardMain
              key={idKey(product)}
              product={product}
              name={rec(product)?.product_name}
              category={rec(rec(product)?.category)?.name}
              categoryLink={lowerOpt(rec(rec(product)?.category)?.slug)}
              badge={rec(product)?.badge || rec(product)?.product_badge}
              currentPrice={rec(product)?.final_price}
              originalPrice={rec(product)?.regular_price}
              discountPercentage={rec(product)?.discount_label}
              discountAmount={rec(product)?.discount_amount}
              rating={rec(product)?.rating ?? rec(product)?.avg_rating}
              image={rec(product)?.product_image}
              link={rec(product)?.slug}
              isStock={rec(product)?.is_stock}
              productData={product}
              from={"new-arrival"}
            />
          ))}
        </div>

        {/* Pagination */}
        <Pagination shopProducts={{ pagination }} currentPage={currentPage} />
      </>
    ) : (
      <>
        <title>No Products Found - Tekzo</title>
        <NoProductFound />
      </>
    )}
    </Filter>
  );
}
