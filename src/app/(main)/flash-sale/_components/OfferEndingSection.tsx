import Breadcrumbs from "@/Components/ReuseableComponent/Breadcrumbs";
import Section from "@/Components/ReuseableComponent/Section";
import { idKey } from "@/lib/render";
import Filter from "@/Components/Shop/Filter";
import { pricesOf } from "@/lib/catalogFilters";
import CardMain from "@/Components/ReuseableComponent/CardMain";
import { rec, lowerOpt } from "@/lib/json";
import NoProductFound from "@/Components/ReuseableComponent/NoProductFound";
import PageDescription from "@/Components/Description/PageDescription";
import type { OfferEndingSectionProps } from "@/app/(main)/flash-sale/_components/OfferEndingSection/offerEndingSection.types";
import HeaderLogoSection from "@/app/(main)/flash-sale/_components/OfferEndingSection/HeaderLogoSection";

export default function OfferEndingSection({
  seo,
  endAt,
  currentFilters,
  displayProducts,
  products,
  pageDescription,
}: OfferEndingSectionProps) {
  return (
    <main>
      <Breadcrumbs />

      <Section>
        <div>
          {/* Header with Logo, Title, Verification Tick Mark & Countdown */}
          <HeaderLogoSection seo={seo} endAt={endAt} />

          {/* Filter Section */}
          <Filter currentFilters={currentFilters} title="Flash sale deals" total={displayProducts.length} prices={pricesOf(products)} searchPlaceholder="Search flash sale deals…">


          {/* Product Grid */}
          {displayProducts.length > 0 ? (
            <div className="grid grid-cols-2 @3xl:grid-cols-3 @5xl:grid-cols-4 my-gap my-my">
              {displayProducts.map((product) => (
                <CardMain
                  key={idKey(product)}
                  product={product}
                  name={rec(product)?.product_name}
                  category={rec(rec(product)?.category)?.name}
                  categoryLink={lowerOpt(rec(rec(product)?.category)?.slug)}
                  badge={rec(product)?.badge}
                  currentPrice={rec(product)?.final_price}
                  originalPrice={rec(product)?.regular_price}
                  discountPercentage={rec(product)?.discount_label}
                  discountAmount={rec(product)?.discount_amount}
                  rating={rec(product)?.rating}
                  image={rec(product)?.product_image}
                  link={rec(product)?.slug}
                  isStock={rec(product)?.is_stock}
                  productData={product}
                  from={"flash-sale"}
                />
              ))}
            </div>
          ) : (
            <NoProductFound />
          )}
          </Filter>
        </div>
      </Section>
      <PageDescription
        title={`Learn More About ${String(seo?.siteName || "TEKZO")} Flash Sale`}
        description={pageDescription}
      />
    </main>
  );
}
