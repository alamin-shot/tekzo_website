import Banner from "@/Components/ReuseableComponent/Banner";
import ProductListJsonLd from "@/Components/SEO/ProductListJsonLd";
import BreadcrumbJsonLd from "@/Components/SEO/BreadcrumbJsonLd";
import { notFound } from "next/navigation";
import { getOfferWithProducts } from "@/services/api";
import { filterAndSortProducts } from "@/helpers/filterProducts";
import type { SlugPageProps } from "@/types/route";
import { fieldsOf, rec } from "@/lib/json";
import ShowingItemsSection from "@/Components/Shop/Offer/ShowingItemsSection";
export { generateMetadata } from "@/services/metadata/offer.metadata";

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
      <BreadcrumbJsonLd items={[{ name: "Shop", path: "/shop" }, { name: "Offers", path: "/shop/offer" }, { name: info?.title, path: `/shop/offer/${slug}` }]} />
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
