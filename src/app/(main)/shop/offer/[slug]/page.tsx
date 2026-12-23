import Banner from "@/Components/ReuseableComponent/Banner";
import ProductListJsonLd from "@/Components/SEO/ProductListJsonLd";
import { notFound } from "next/navigation";
import { getOfferWithProducts } from "@/lib/api";
import { filterAndSortProducts } from "@/utils/filterProducts";
import type { SlugPageProps } from "@/types/route";
import { fieldsOf, rec } from "@/lib/json";
import ShowingItemsSection from "@/app/(main)/shop/offer/[slug]/_components/ShowingItemsSection";
export { generateMetadata } from "@/app/(main)/shop/offer/[slug]/_components/page.metadata";

export default async function OfferSlugPage({ params, searchParams }: SlugPageProps) {
  const { slug } = await params;
  const resolvedSearchParams = await searchParams;
  const currentPage = Number(resolvedSearchParams?.page) || 1;

  const currentFilters = {
    min_price: resolvedSearchParams?.min_price || "",
    max_price: resolvedSearchParams?.max_price || "",
    sort_by: resolvedSearchParams?.sort_by || "",
    brand: resolvedSearchParams?.brand || "",
    category: resolvedSearchParams?.category || "",
    stock: resolvedSearchParams?.stock || "",
  };

  const data = await getOfferWithProducts(slug, currentPage, currentFilters);

  if (!rec(data)?.offer) notFound();

  const { offer, products = [], pagination } = fieldsOf(data);
  const displayProducts = filterAndSortProducts(products, currentFilters);
  // `offer` is truthy here; a primitive offer has no fields (as `offer.title` gave undefined).
  const info = rec(offer);

  return (
    <div>
      <ProductListJsonLd products={displayProducts} path={`/shop/offer/${slug}`} name={info?.title} />
      <Banner image={info?.banner} title={info?.title} h1={undefined} hideImageOnMobile={undefined} />
      <ShowingItemsSection
        info={info}
        currentFilters={currentFilters}
        displayProducts={displayProducts}
        pagination={pagination}
        currentPage={currentPage}
      />
    </div>
  );
}
