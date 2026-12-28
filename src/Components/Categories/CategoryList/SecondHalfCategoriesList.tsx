import CategoryGroup from "@/Components/Categories/CategoryList/CategoryGroup";
import { toCategoryGroups } from "@/helpers/Categories/CategoryList/categoryGroups.helpers";


interface SecondHalfCategoriesListProps {
  secondHalf: unknown;
}

export default function SecondHalfCategoriesList({ secondHalf }: SecondHalfCategoriesListProps) {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 lg:gap-6 items-stretch">
      {toCategoryGroups(secondHalf).map((group) => <CategoryGroup key={group.id} group={group} first={false} />)}
    </div>
  );
}
