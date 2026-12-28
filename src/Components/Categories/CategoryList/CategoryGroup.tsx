"use client";

import type { CategoryGroupData } from "@/types/components/Categories/categoryGroup.types";
import SectionHeading from "@/Components/ReuseableComponent/SectionHeading";
import CategoryCard from "@/Components/Categories/CategoryList/CategoryCard";
import CategoryCardOutline from "@/Components/Categories/CategoryList/CategoryCardOutline";
import { useNearScreen } from "@/hooks/Categories/CategoryList/useNearScreen";

type CategoryGroupProps = {
  group: CategoryGroupData;
  /** In the first screens: complete from the start. */
  first: boolean;
};

/**
 * A category's heading and products. The page has 100+ of these; starting every
 * full card at once froze phones, so the cards further down begin as outlines.
 */
export default function CategoryGroup({ group, first }: CategoryGroupProps) {
  const { areaRef, near } = useNearScreen(first);
  const Card = near ? CategoryCard : CategoryCardOutline;

  return (
    <div ref={areaRef} className="flex flex-col h-full">
      <SectionHeading title={group.name} link={`/categories/${group.slug}`} logo={group.logo} banner={group.banner} plain={!near} />
      <div className="grid grid-cols-2 my-gap my-my flex-1 items-stretch [&>*]:h-full">
        {group.products.map((product) => <Card key={String(product.id)} product={product} />)}
      </div>
    </div>
  );
}
