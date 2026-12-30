// app/products/[productDetails]/page.jsx
import ProductOpenGraph from "@/Components/SEO/ProductOpenGraph";
import ProductJsonLd from "@/Components/SEO/ProductJsonLd";
import BreadcrumbJsonLd from "@/Components/SEO/BreadcrumbJsonLd";
import { productCrumbs } from "@/lib/seo/breadcrumbs";
import PriceTable from "@/Components/ReuseableComponent/PriceTable";
import { storagePriceRows, versionLabel } from "@/helpers/ReuseableComponent/ProductDetails/priceRows.helpers";
import QuickAnswers from "@/Components/SEO/QuickAnswers";
import { buildProductAnswers } from "@/lib/seo/quickAnswers";
import ProductViewTracker from "@/Components/Tracker/ProductViewTracker";
import ProductDetails from "@/Components/ReuseableComponent/ProductDetails/ProductDetails";
import {
  getProduct,
  getRelatedProducts,
  getProductReviews,
  getSettings,
  getBrands,
  getPolicies,
} from "@/services/api";
import type { ParamsOnlyProps } from "@/types/route";
import { isList, rec } from "@/lib/json";
export { generateMetadata } from "@/services/metadata/product.metadata";

// Without this, the route had no generateStaticParams and no revalidate
// window, so every visit re-ran the full SSR render even though the
// underlying getProduct() fetch was already cached (revalidate: false +
// tag-based). This lets Next cache the rendered HTML per slug for an hour;
// a price/stock change still busts it immediately via the existing
// on-demand tag revalidation (tags: ["products", `product-${slug}`]).
export const revalidate = 3600;

export async function generateStaticParams() {
  return [];
}

// ─── Page Component ───────────────────────────────────────
const ProductDetailsPage = async ({ params }: ParamsOnlyProps) => {
  const { productDetails } = await params;

  const [data, relatedProductsData, reviewsData, companySetting, policies] =
    await Promise.all([
      getProduct(productDetails),
      getRelatedProducts(productDetails),
      getProductReviews(productDetails),
      // already fetched (and cached) by the root layout — this just reuses it,
      // no extra network call, so ShareDetails doesn't need its own client fetch
      getSettings(),
      getPolicies(),
    ]);

  const seo = rec(data)?.seoData;
  const allBrands = await getBrands();
  const brandTagline = rec((isList(allBrands) ? allBrands : []).find((b) => rec(b)?.slug === rec(rec(data)?.brand)?.slug))?.tagline;

  return (
    <div>
      <ProductOpenGraph product={data} />
      <ProductJsonLd seo={seo} product={data} />
      <BreadcrumbJsonLd items={productCrumbs(data, `/product/${productDetails}`)} />

      <ProductViewTracker product={data} />

      <ProductDetails
        productDetails={data}
        relatedProductsData={relatedProductsData}
        reviewsData={reviewsData}
        supportPhone={rec(companySetting)?.primary_phone_number}
        companySetting={companySetting}
        policies={policies}
        afterDetails={(() => {
          const qa = buildProductAnswers(data, reviewsData, brandTagline);
          const version = versionLabel(data);
          return (
            <>
              <PriceTable
                id="price-list"
                title={`${String(rec(data)?.product_name)} price list in Bangladesh`}
                note={version ? `Version: ${version}` : null}
                columns={["Storage", "Price", "Availability"]}
                rows={storagePriceRows(data)}
              />
              {qa ? <QuickAnswers {...qa} /> : null}
            </>
          );
        })()}
      />
    </div>
  );
};

export default ProductDetailsPage;
