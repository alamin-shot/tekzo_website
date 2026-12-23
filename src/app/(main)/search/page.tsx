import { redirect } from "next/navigation";
import Banner from "@/Components/ReuseableComponent/Banner";
import type { SearchPageProps } from "@/types/route";
import { lengthOpt, rec } from "@/lib/json";
import { getSearchProducts } from "@/app/(main)/search/_components/page.helpers";
import SearchPageResults from "@/app/(main)/search/_components/SearchPageResults";

export async function generateMetadata({ searchParams }: SearchPageProps) {
  const params = await searchParams;
  const query = params?.search || params?.query || "";
  return {
    title: query ? `Search results for "${query}"` : "Search Products",
    description: `Browse search results for ${query}`,
    // Google asks for internal search results to stay out of its index.
    robots: { index: false, follow: true },
    other: {
      "content-signal": "search=yes,ai-train=no",
    },
  };
}

const SearchPage = async ({ searchParams }: SearchPageProps) => {
  const params = await searchParams;

  // One URL key for the term: the catalog filter bar reads and writes `search`.
  // Old links (header "view all", SEO search template, bookmarks) use `query`:
  // move them to `search`, keeping every other filter.
  if (params?.query && !params?.search) {
    const next = new URLSearchParams();
    for (const [key, value] of Object.entries(params)) {
      if (key !== "query" && typeof value === "string" && value) next.set(key, value);
    }
    next.set("search", String(params.query));
    redirect(`/search?${next.toString()}`);
  }

  const searchQuery = params?.search || "";
  const currentPage = Number(params?.page) || 1;

  // The API's term parameter is still called `query`.
  const { products } = await getSearchProducts({
    query: searchQuery,
    page: currentPage,
    min_price: params?.min_price || null,
    max_price: params?.max_price || null,
    sort_by: params?.sort_by || null,
    brand: params?.brand || null,
    category: params?.category || null,
    stock: params?.stock || null,
  });

  const hasProducts =
    Number(lengthOpt(rec(products)?.data)) > 0 || Number(lengthOpt(rec(rec(products)?.products)?.data)) > 0;

  // Normalise products to the shape ShopProducts / Pagination expect
  const normalisedProducts = rec(products)?.products || products;

  return (
    <div>
      <div className="overflow-visible">
        <Banner h1="Search Results" image={"/all-product-banner.webp"} title={"Search Results"} />
      </div>
      <SearchPageResults
        searchQuery={searchQuery}
        normalisedProducts={normalisedProducts}
        currentPage={currentPage}
        hasProducts={hasProducts}
      />
    </div>
  );
};

export default SearchPage;
