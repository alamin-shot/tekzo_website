import type { Metadata } from "next";
import Banner from "@/Components/ReuseableComponent/Banner";
import ProductListJsonLd from "@/Components/SEO/ProductListJsonLd";
import Breadcrumbs from "@/Components/ReuseableComponent/Breadcrumbs";
import PageDescription from "@/Components/ReuseableComponent/PageDescription";
import FeaturedProductsSearchFilter from "@/Components/FeaturedProducts/FeaturedProductsSearchFilter";
import FeaturedProductsList from "@/Components/FeaturedProducts/FeaturedProductsList";
import ShowcaseLayer from "@/Components/Showcase/ShowcaseLayer";
import { getFeaturedPage } from "@/services/api/product/featuredPage";
import { getSeoPage } from "@/services/api";
import { getPageBanner } from "@/services/media/pageBanner.service";
import { rec } from "@/lib/json";
import type { SearchPageProps } from "@/types/route";

export const revalidate = 3600;

// ─── Metadata Generation ───────────────────────────────────────
export async function generateMetadata(): Promise<Metadata> {
  const baseUrl = (process.env.NEXT_PUBLIC_URL || "https://www.tekzo.com.bd").replace(/\/$/, "");
  const canonical = `${baseUrl}/featured-products`;
  const title = "Featured Products";
  const description = "Explore our featured products at Tekzo. Discover authentic smartphones, audio devices, smart wearables, and premium accessories in Bangladesh with official warranty.";
  const ogImage = "/featured/share.jpg"; // 1200 x 630

  return {
    title,
    description,
    keywords: ["featured products", "tekzo featured products", "best tech products bangladesh", "smartphones", "gadgets", "accessories"],
    metadataBase: new URL(baseUrl),
    alternates: { canonical },
    openGraph: {
      title: `${title} | Tekzo`,
      description,
      url: canonical,
      siteName: "Tekzo",
      type: "website",
      locale: "en_US",
      images: [
        {
          url: ogImage,
          width: 1200,
          height: 630,
          alt: "Featured Products - Tekzo",
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: `${title} | Tekzo`,
      description,
      images: ogImage,
    },
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        "max-image-preview": "large",
        "max-snippet": -1,
      },
    },
  };
}

// ─── Page Component (Server-Side) ───────────────────────────────
const FeaturedProductsPage = async ({ searchParams }: SearchPageProps) => {
  const [page, seo] = await Promise.all([getFeaturedPage(await searchParams), getSeoPage("featured-products")]);
  // POS "Pages", page "Featured Products"
  const banner = await getPageBanner(rec(seo)?.banner);

  return (
    <div>
      <ProductListJsonLd products={page.raw} path="/featured-products" name="Featured Products" />
      <Banner image={banner} title="Featured Products" h1={undefined} hideImageOnMobile={undefined} />
      <div className="">
        <Breadcrumbs />

        {/* Search Filter Header - Client Component */}
        <FeaturedProductsSearchFilter />

        {/* Scenes and product grid - Server Component */}
        <FeaturedProductsList page={page} />
      </div>

      <PageDescription
        title="Learn More About Our Featured Products"
        description="Explore Tekzo's handpicked selection of top-featured devices and accessories. We bring you the latest high-performance smartphones, premium audio gear, smart wearables, fast chargers, and top tech accessories at unbeatable prices in Bangladesh. All products are 100% authentic and backed by official brand warranty and dedicated customer support."
      />
      <ShowcaseLayer />
    </div>
  );
};

export default FeaturedProductsPage;
