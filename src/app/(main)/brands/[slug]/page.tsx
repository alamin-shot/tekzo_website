import { getAllBrands, getBrandProducts } from "@/lib/api";
import QuickAnswers from "@/Components/SEO/QuickAnswers";
import { buildListingAnswers } from "@/lib/seo/quickAnswers";
import ProductListJsonLd from "@/Components/SEO/ProductListJsonLd";
import Banner from "@/Components/ReuseableComponent/Banner";
import SingleCategory from "@/Components/Home/Categories/CategoryDetails/SingleCategory";
import PageDescription from "@/Components/ReuseableComponent/PageDescription";
import NoProductFound from "@/Components/ReuseableComponent/NoProductFound";
import type { SlugPageProps } from "@/types/route";
import { fieldsOf, lowerOpt, mapList, rec } from "@/lib/json";
export { generateMetadata } from "@/app/(main)/brands/[slug]/_components/page.metadata";

export const revalidate = 3600;

export async function generateStaticParams() {
  const result = await getAllBrands();
  const brands = rec(rec(result)?.data)?.brands || [];
  // (`brands.map` / `brand.slug` threw for a non-array / null brand; kept)
  return mapList(brands, (brand) => ({ slug: lowerOpt(fieldsOf(brand).slug) }));
}

// ─── Page Component ───────────────────────────────────────
export default async function BrandPage({ params, searchParams }: SlugPageProps) {
  // Await params and searchParams in Next.js 15
  const { slug } = await params;
  const resolvedSearchParams = await searchParams;
  const { category, brand, page, sort_by, stock, min_price, max_price, search } = fieldsOf(resolvedSearchParams);

  // Fetch data immediately for initial render - no Suspense delay
  const currentPage = Number(page) || 1;
  const baseProduct = await getBrandProducts(slug, category, currentPage, sort_by, stock, min_price, max_price, search);

  // The listing endpoint applies search, filters and sort itself.
  const product = baseProduct;
  const listing = rec(product);

  return (
    <div>
      <ProductListJsonLd products={listing?.products} path={`/brands/${slug}`} name={listing?.name} />
      <Banner image={listing?.banner || "/all-product-banner.webp"} title={listing?.name || "product not found"} h1={undefined} hideImageOnMobile={undefined} />
      {product ? (
        <>
          <SingleCategory product={product} activeCategory={category} activeBrand={brand} pagination={listing?.pagination} currentPage={currentPage} />
          {(() => {
            const qa = buildListingAnswers({
              kind: "brand",
              entity: { name: listing?.name, slug },
              products: listing?.products,
              total: rec(listing?.pagination)?.total,
              brand: { name: listing?.name, slug },
              tagline: listing?.tagline,
              path: `/brands/${slug}`,
            });
            return qa ? <QuickAnswers {...qa} /> : null;
          })()}
          <PageDescription title={listing?.name ? `Learn More About ${String(listing.name)}` : "Learn More About This Brand"} description={listing?.description} />
        </>
      ) : (
        <>
          <title>No Products Found - Tekzo</title>
          <NoProductFound></NoProductFound>
        </>
      )}
    </div>
  );
}
