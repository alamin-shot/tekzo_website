import CategoryGroup from "@/Components/Categories/CategoryList/CategoryGroup";
import { toCategoryGroups } from "@/helpers/Categories/CategoryList/categoryGroups.helpers";

/** Categories drawn completely on the server: the first two rows on a computer. */
const COMPLETE = 4;

interface FirstHalfCategoriesListProps {
  firstHalf: unknown;
}

export default function FirstHalfCategoriesList({ firstHalf }: FirstHalfCategoriesListProps) {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 lg:gap-6 items-stretch">
      {toCategoryGroups(firstHalf).map((group, index) => <CategoryGroup key={group.id} group={group} first={index < COMPLETE} />)}
    </div>
  );
}
