import { getCategoryInfo, getCategoryProductsBySlug } from "@/services/api";
import QuickAnswers from "@/Components/SEO/QuickAnswers";
import { buildListingAnswers } from "@/lib/seo/quickAnswers";
import ProductListJsonLd from "@/Components/SEO/ProductListJsonLd";
import BreadcrumbJsonLd from "@/Components/SEO/BreadcrumbJsonLd";
import Banner from "@/Components/ReuseableComponent/Banner";
import SingleCategory from "@/Components/Home/Categories/CategoryDetails/SingleCategory";
import PageDescription from "@/Components/ReuseableComponent/PageDescription";
import NoProductFound from "@/Components/ReuseableComponent/NoProductFound";
import type { SlugPageProps } from "@/types/route";
import { fieldsOf, rec } from "@/lib/json";
export { generateMetadata } from "@/services/metadata/category.metadata";

export const revalidate = 3600;

// ─── Page Component ───────────────────────────────────────
export default async function CategoryPage({ params, searchParams }: SlugPageProps) {
  const resolvedSearchParams = await searchParams;
  const resolvedParams = await params;
  const { slug } = resolvedParams;
  const { brand, page, sort_by, stock, min_price, max_price, search } = fieldsOf(resolvedSearchParams);

  // Fetch both pieces of data immediately - no Suspense delay
  const categoryInfo = rec(await getCategoryInfo(slug));
  const currentPage = Number(page) || 1;
  const baseProduct = await getCategoryProductsBySlug(slug, brand, currentPage, sort_by, stock, min_price, max_price, search);

  // The listing endpoint applies search, filters and sort itself.
  const product = baseProduct;
  const listing = rec(product);

  return (
    <div>
      <ProductListJsonLd products={listing?.products} path={`/categories/${slug}`} name={categoryInfo?.name} />
      <BreadcrumbJsonLd items={[{ name: "Categories", path: "/categories" }, { name: categoryInfo?.name, path: `/categories/${String(categoryInfo?.slug || slug)}` }]} />
      <Banner image={categoryInfo?.banner || "/all-product-banner.webp"} title={categoryInfo?.name || "no product found"} h1={undefined} hideImageOnMobile={undefined} />
      {product ? (
        <>
          <SingleCategory fromCategory={"fromCategory"} product={product} activeBrand={brand} pagination={listing?.pagination} currentPage={currentPage} />
          {(() => {
            const qa = buildListingAnswers({
              kind: "category",
              entity: { name: categoryInfo?.name, slug },
              products: listing?.products,
              total: rec(listing?.pagination)?.total,
              brand: undefined,
              tagline: undefined,
              path: `/categories/${slug}`,
            });
            return qa ? <QuickAnswers {...qa} /> : null;
          })()}
          <PageDescription title={categoryInfo?.name ? `Learn More About ${String(categoryInfo.name)}` : "Learn More About This Category"} description={listing?.description || categoryInfo?.description} />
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
