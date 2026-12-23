import ProductListJsonLd from "@/Components/SEO/ProductListJsonLd";
import Banner from "@/Components/ReuseableComponent/Banner";
import { getShopProducts, getBrands, getCategories } from "@/lib/api";
import type { SearchPageProps } from "@/types/route";
import { rec } from "@/lib/json";
import { buildShopQuery } from "@/app/(main)/shop/_components/page.helpers";
import ShopSection from "@/app/(main)/shop/_components/ShopSection";
export { generateMetadata } from "@/app/(main)/shop/_components/page.metadata";

const Shop = async ({ searchParams }: SearchPageProps) => {
  const params = await searchParams;

  // /shops filters, sorts and searches server-side; the response is used as-is.
  const [shopProducts, brands, categories] = await Promise.all([
    getShopProducts(
      buildShopQuery({
        page: params?.page || 1,
        min_price: params?.min_price || null,
        max_price: params?.max_price || null,
        sort_by: params?.sort_by || null,
        brand: params?.brand || null,
        category: params?.category || null,
        stock: params?.stock || null,
        search: params?.search || null,
      }),
    ),
    getBrands(),
    getCategories(),
  ]);

  const currentPage = Number(params?.page) || 1;
  const shop = rec(shopProducts);
  const seoData = rec(shop?.seoData);

  return (
    <div>
      <ProductListJsonLd products={rec(shop?.products)?.data} path="/shop" name={seoData?.title || "Shop"} description={seoData?.description} />
      <div className="overflow-visible">
        <Banner
          image={seoData?.banner || "/all-product-banner.webp"}
          title={seoData?.title || "Shop"}
          h1={undefined}
          hideImageOnMobile={undefined}
        />
      </div>
      <ShopSection
        brands={brands}
        categories={categories}
        shop={shop}
        shopProducts={shopProducts}
        currentPage={currentPage}
        seoData={seoData}
      />
    </div>
  );
};

export default Shop;
