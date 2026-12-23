import type { CategoryListProps } from "@/types/props/category";
import { fieldsOf, filterList, lengthOf, mapList, rec, requireString, sliceOf } from "@/lib/json";
import { nodeOf } from "@/lib/render";
import {
  getCatProducts,
  someOpt,
  includesOpt,
  productMatches,
} from "@/Components/Categories/CategoryList/categoryList.helpers";
import CategoryPanel from "@/Components/Categories/CategoryList/CategoryPanel";
import SecondHalfCategoriesList from "@/Components/Categories/CategoryList/SecondHalfCategoriesList";
import FirstHalfCategoriesList from "@/Components/Categories/CategoryList/FirstHalfCategoriesList";

const CategoryList = async ({ categoryFilter = "", searchQuery = "" }: CategoryListProps) => {
  const { categories, seoData } = await getCatProducts();

  if (!lengthOf(categories)) {
    return (
      <p className="text-center text-gray-500 py-10">No categories found</p>
    );
  }

  // Filter categories based on categoryFilter
  let filteredCategories: unknown = categoryFilter
    ? filterList(categories, (cat) => fieldsOf(cat).slug === categoryFilter)
    : categories;

  // Filter by search query if provided
  // (`searchQuery.trim()` threw for a non-string search param; kept)
  if (requireString(searchQuery).trim()) {
    const query = requireString(searchQuery).toLowerCase();
    filteredCategories = filterList(filteredCategories, (category) => {
      const { name, products } = fieldsOf(category);
      // Search in category name
      const categoryMatch = includesOpt(name, query);

      // Search in product names within the category
      const productsMatch = someOpt(products, (product) => productMatches(product, query));

      return categoryMatch || productsMatch;
    });

    // If searching within products, also filter products within categories
    filteredCategories = filterList(
      mapList(filteredCategories, (category) => {
        const fields = fieldsOf(category);
        return {
          ...fields,
          products: filterList(
            fields.products,
            (product) =>
              productMatches(product, query) ||
              includesOpt(fields.name, query),
          ),
        };
      }),
      (category) => Number(lengthOf(fieldsOf(category).products)) > 0,
    );
  }

  if (lengthOf(filteredCategories) === 0) {
    return (
      <div className="text-center py-10">
        <p className="text-gray-500 text-lg mb-2">
          {searchQuery
            ? `No results found for "${String(searchQuery)}"`
            : "No products found for this category"}
        </p>
        {nodeOf(searchQuery && (
          <p className="text-gray-400 text-sm">
            Try searching with different keywords
          </p>
        ))}
      </div>
    );
  }

  const midPoint = Math.ceil(Number(lengthOf(filteredCategories)) / 2);
  const firstHalf = sliceOf(filteredCategories, 0, midPoint);
  const secondHalf = sliceOf(filteredCategories, midPoint);
  const seo = rec(seoData);

  return (
    <>
      {/* First Half Categories */}
      <FirstHalfCategoriesList firstHalf={firstHalf} />

      {nodeOf(seo?.info_banner && (
        <CategoryPanel seo={seo} />
      ))}

      {/* Second Half Categories */}
      <SecondHalfCategoriesList secondHalf={secondHalf} />
    </>
  );
};

export default CategoryList;
