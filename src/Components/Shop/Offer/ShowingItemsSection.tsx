import Breadcrumbs from "@/Components/ReuseableComponent/Breadcrumbs";
import { nodeOf, idKey } from "@/lib/render";
import CountdownTimer from "@/Components/Shop/Offer/CountdownTimer";
import Filter from "@/Components/Shop/Filter";
import { fieldsOf, rec } from "@/lib/json";
import CardMain from "@/Components/ReuseableComponent/CardMain";
import NoProductFound from "@/Components/ReuseableComponent/NoProductFound";
import Pagination from "@/Components/Shop/Pagination";
import PageDescription from "@/Components/ReuseableComponent/PageDescription";
import type { JsonRecord } from "@/types/json";

interface ShowingItemsSectionProps {
  info: JsonRecord | undefined;
  currentFilters: { min_price: {}; max_price: {}; sort_by: {}; brand: {}; category: {}; stock: {}; };
  displayProducts: unknown[];
  pagination: unknown;
  currentPage: number;
}

export default function ShowingItemsSection({
  info,
  currentFilters,
  displayProducts,
  pagination,
  currentPage,
}: ShowingItemsSectionProps) {
  return (
    <div className="">
      <Breadcrumbs />

      <div className="w-full  py-4">
        {/* Title + Countdown row */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-4">
          <h1 className="text-3xl sm:text-4xl font-extrabold text-gray-900 leading-tight max-w-2xl">
            {nodeOf(info?.title)}
          </h1>
          <CountdownTimer endAt={info?.end_at} />
        </div>

        <div className="border-t border-gray-400 mb-4" />

        {/* Filter Section */}
        <Filter currentFilters={currentFilters} />

        {/* Item count */}
        <p className="text-sm text-gray-700 mb-6">
          Showing:{" "}
          <span className="font-bold">
            ({displayProducts.length} Items)
          </span>
        </p>

        {/* Product grid */}
        {displayProducts.length > 0 ? (
          <div className="mt-4 lg:mt-6 xl:mt-8 overflow-x-clip grid grid-cols-2 lg:grid-cols-4 my-gap">
            {displayProducts.map((product) => {
              // `product.product_name` etc. threw for a null product; fieldsOf keeps that.
              const p = fieldsOf(product);
              return (
              <CardMain
                key={idKey(product)}
                product={product}
                name={p.product_name}
                currentPrice={p.final_price}
                originalPrice={p.regular_price}
                discountPercentage={p.discount_label}
                discountAmount={p.discount_amount}
                image={p.product_image}
                link={p.slug}
                isStock={"true"}
                from={"offer"}
                offerName={rec(rec(product)?.brand)?.name}
                offerLink={rec(rec(product)?.brand)?.slug}
              />
              );
            })}
          </div>
        ) : (
          <NoProductFound />
        )}

        <Pagination shopProducts={{ pagination }} currentPage={currentPage} />
        <PageDescription
          title={
            info?.title
              ? `Learn More About ${String(info.title)}`
              : "Learn More About This Offer"
          }
          description={info?.description}
        />
      </div>
    </div>
  );
}
