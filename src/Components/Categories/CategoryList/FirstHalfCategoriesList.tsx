import { mapList, rec, lowerOpt, sliceOf, fieldsOf } from "@/lib/json";
import { idKey } from "@/lib/render";
import SectionHeading from "@/Components/ReuseableComponent/SectionHeading";
import CardMain from "@/Components/ReuseableComponent/CardMain";

interface FirstHalfCategoriesListProps {
  firstHalf: unknown;
}

export default function FirstHalfCategoriesList({ firstHalf }: FirstHalfCategoriesListProps) {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 lg:gap-6 items-stretch">
      {mapList(firstHalf, (item, index) => (
        <div key={idKey(item)} className="flex flex-col h-full">
          <SectionHeading
            title={rec(item)?.name}
            link={`/categories/${lowerOpt(rec(item)?.slug)}`}
            logo={rec(item)?.logo}
            banner={rec(item)?.banner}
          />
          <div className="grid grid-cols-2 my-gap my-my flex-1 items-stretch [&>*]:h-full">
            {mapList(sliceOf(fieldsOf(item).products, 0, 2), (product) => (
              <CardMain
                key={idKey(product)}
                product={product}
                discountPrice={rec(product)?.discount_amount}
                currentPrice={rec(product)?.final_price}
                originalPrice={rec(product)?.regular_price}
                discount={rec(product)?.discount}
                discountPercentage={rec(product)?.discount_label}
                rating={rec(product)?.rating}
                image={rec(product)?.product_image}
                link={rec(product)?.slug}
                name={rec(product)?.name}
                category={rec(product)?.category}
                discountAmount={rec(product)?.price}
                isStock={rec(product)?.is_stock}
                from={"categories"}
                categoryPageName={rec(rec(product)?.brand)?.name}
                categoryPageLink={rec(rec(product)?.brand)?.slug}
              />
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}
