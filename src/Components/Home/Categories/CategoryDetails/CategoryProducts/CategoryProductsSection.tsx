import CardMain from "@/Components/ReuseableComponent/CardMain";
import SplitStart from "@/Components/ReuseableComponent/SplitStart";
import { idKey, nodeOf } from "@/lib/render";
import { rec, lowerOpt } from "@/lib/json";
import Image from "next/image";
import { mediaSrc } from "@/helpers/media";
import Pagination from "@/Components/Shop/Pagination";
import type { CategoryProductsSectionProps } from "@/types/components/Home/Categories/CategoryDetails/CategoryProducts/CategoryProductsSection/categoryProductsSection.types";
import CategoryProductsPanel from "@/Components/Home/Categories/CategoryDetails/CategoryProducts/CategoryProductsSection/CategoryProductsPanel";

export default function CategoryProductsSection({
  filteredProducts,
  fromCategory,
  isValidImage,
  info,
  pagination,
  currentPage,
}: CategoryProductsSectionProps) {
  return (
    <div className="mt-6 lg:mt-8 xl:mt-10 overflow-x-clip ">
      <CategoryProductsPanel
        filteredProducts={filteredProducts}
        fromCategory={fromCategory}
      />
      <div className="my-mt">
        {nodeOf(isValidImage(info?.info_banner) && (
          <div className="w-full h-30 lg:h-50 xl:h-60 my-4 lg:my-6 xl:my-8 overflow-hidden">
            <Image
              src={mediaSrc(info?.info_banner)}
              alt={`${String(info?.name)} banner`}
              // Reduce these to reasonable desktop-max sizes
              width={1600}
              height={900}
              className="w-full h-full object-cover rounded-2xl lg:rounded-3xl"
              priority
              fetchPriority="high"
              // Add sizes to help Next.js serve smaller versions to mobile
              quality={90}
              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 1600px"
            />
          </div>
        ))}
      </div>
      <div className="grid grid-cols-2 @3xl:grid-cols-3 @5xl:grid-cols-4 my-gap">
        <SplitStart height={1600}>
        {filteredProducts.slice(4).map((product) => (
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
            brandLink={rec(rec(product)?.category)?.slug}
            brandName={rec(rec(product)?.category)?.name}
            // categoryLink={product?.category?.slug?.toLowerCase()}
            categoryLink={lowerOpt(rec(rec(product)?.brand)?.slug)}
            categoryName={rec(rec(product)?.brand)?.name}
            fromCategory={fromCategory}
          />
        ))}
        </SplitStart>
      </div>

      <SplitStart height={80}><Pagination shopProducts={{ pagination }} currentPage={currentPage} /></SplitStart>
    </div>
  );
}
