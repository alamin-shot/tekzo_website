// app/products/[productDetails]/page.jsx
import dynamic from "next/dynamic";
import QuickAnswers from "@/Components/SEO/QuickAnswers";
import { buildUsedDeviceAnswers } from "@/lib/seo/quickAnswers";
import ProductOpenGraph from "@/Components/SEO/ProductOpenGraph";
import ProductJsonLd from "@/Components/SEO/ProductJsonLd";
import BreadcrumbJsonLd from "@/Components/SEO/BreadcrumbJsonLd";
import { productCrumbs } from "@/lib/seo/breadcrumbs";
import ProductViewTracker from "@/Components/Tracker/ProductViewTracker";
import {
  getBrands,
  getUsedDeviceProduct,
  getSettings,
  getPreOwnedRelatedProducts,
} from "@/services/api";
import type { SlugPageProps } from "@/types/route";
import { fieldsOf, isList, rec } from "@/lib/json";
export { generateMetadata } from "@/services/metadata/usedDeviceProduct.metadata";

// swiper only ships to routes that actually render a slider
const ProductDetails = dynamic(
  () => import("@/Components/UsedDevice/UsedDeviceProductDetails/ProductDetails/ProductDetails"),
);

// ─── Page Component ───────────────────────────────────────
const ProductDetailsPage = async ({ params, searchParams }: SlugPageProps) => {
  const { slug } = await params;
  const { preOwnedId } = fieldsOf(await searchParams); // Capture the ID from query string

  const data = await getUsedDeviceProduct(slug, preOwnedId);
  const companySetting = rec(await getSettings());
  const relatedProducts = await getPreOwnedRelatedProducts(slug, preOwnedId);

  const seo = rec(data)?.seoData;
  const allBrands = await getBrands();
  const brandMatch = (isList(allBrands) ? allBrands : []).find((b) => rec(b)?.slug === rec(rec(data)?.brand)?.slug);
  const brandTagline = rec(brandMatch)?.tagline;
  const qa = buildUsedDeviceAnswers(data, brandTagline, `/used-device/product/${slug}`);

  return (
    <div>
      <ProductOpenGraph product={data} />
      <ProductJsonLd seo={seo} />
      <BreadcrumbJsonLd items={productCrumbs(data, `/used-device/product/${slug}${preOwnedId ? `?preOwnedId=${String(preOwnedId)}` : ""}`)} />

      <ProductViewTracker product={data} />

      <ProductDetails
        productDetails={data}
        supportPhone={companySetting?.primary_phone_number}
        relatedProducts={relatedProducts}
        afterDetails={qa ? <QuickAnswers {...qa} /> : null}
      />
    </div>
  );
};

export default ProductDetailsPage;
