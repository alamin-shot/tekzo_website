import type { Metadata } from "next";
import Banner from "@/Components/ReuseableComponent/Banner";
import ProductListJsonLd from "@/Components/SEO/ProductListJsonLd";
import { getNewArrivalProducts } from "@/lib/api";
import Breadcrumbs from "@/Components/ReuseableComponent/Breadcrumbs";
import PageDescription from "@/Components/Description/PageDescription";
import type { SearchPageProps } from "@/types/route";
import { rec } from "@/lib/json";
import TekzoNewArrivalSection from "@/app/(main)/new-arrival-products/_components/TekzoNewArrivalSection";

export async function generateMetadata({ searchParams }: SearchPageProps): Promise<Metadata> {
  const resolvedSearchParams = await searchParams;
  const page = Number(resolvedSearchParams?.page) || 1;
  const pageSuffix = page > 1 ? ` - Page ${page}` : "";
  const canonical = page > 1 ? `/new-arrival-products?page=${page}` : "/new-arrival-products";

  return {
    title: `New Arrivals${pageSuffix} — Latest Tech Products`,
    description: "Explore the latest new arrivals at Tekzo. Fresh smartphones, earbuds, smartwatches, and gadgets with official warranty.",
    alternates: {
      canonical,
    },
    openGraph: {
      title: `New Arrivals${pageSuffix} — Latest Tech Products`,
      description: "Explore the latest new arrivals at Tekzo. Fresh smartphones, earbuds, smartwatches, and gadgets with official warranty.",
      url: canonical,
      siteName: "Tekzo",
      type: "website",
      images: [
        {
          url: "/sidebar-icons/offers.png",
          width: 1200,
          height: 630,
          alt: "Tekzo New Arrivals",
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      images: ["/sidebar-icons/offers.png"],
    },
  };
}

export default async function NewArrivalProductsPage({ searchParams }: SearchPageProps) {
  const resolvedSearchParams = await searchParams;
  const currentPage = Number(resolvedSearchParams?.page) || 1;

  const currentFilters = {
    min_price: resolvedSearchParams?.min_price || "",
    max_price: resolvedSearchParams?.max_price || "",
    sort_by: resolvedSearchParams?.sort_by || "",
    brand: resolvedSearchParams?.brand || "",
    category: resolvedSearchParams?.category || "",
    stock: resolvedSearchParams?.stock || "",
    search: resolvedSearchParams?.search || "",
  };

  const { products, pagination, description, seoData } = await getNewArrivalProducts(
    currentPage,
    currentFilters,
  );

  // The API filters, searches and sorts (sold-out last on price sorts): shown as returned.
  const displayProducts = products;

  const pageDescription =
    description ||
    rec(seoData)?.page_description ||
    "Explore the latest new arrivals at Tekzo. Discover freshly released smartphones, premium audio gear, smartwatches, chargers, and the most exciting tech accessories in Bangladesh. Every product is 100% authentic, backed by official warranty, and delivered quickly to your doorstep.";

  return (
    <div className="min-h-screen">
      <ProductListJsonLd products={displayProducts} path="/new-arrival-products" name="New Arrival" description={rec(seoData)?.description} />
      <Banner image="/all-product-banner.webp" title="New Arrival" h1={undefined} hideImageOnMobile={undefined} />

      <main>
        <Breadcrumbs />

        <TekzoNewArrivalSection
          displayProducts={displayProducts}
          pagination={pagination}
          products={products}
          currentFilters={currentFilters}
          currentPage={currentPage}
        />
        <PageDescription
          title="Learn More About TEKZO New Arrivals"
          description={pageDescription}
        />
      </main>
    </div>
  );
}
