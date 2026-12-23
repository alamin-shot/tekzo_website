import BottomRightSection from "@/Components/ReuseableComponent/CardMain/BottomRightSection";

interface BottomRightPanelProps {
  fromCategory: unknown;
  categoryLink: unknown;
  categoryName: unknown;
  from: unknown;
  offerLink: unknown;
  offerName: unknown;
  categoryPageCond: unknown;
  categoryPageLink: unknown;
  categoryPageName: unknown;
  brandLink: unknown;
  brandName: unknown;
  categoryCond: unknown;
  category: unknown;
}

export default function BottomRightPanel({
  fromCategory,
  categoryLink,
  categoryName,
  from,
  offerLink,
  offerName,
  categoryPageCond,
  categoryPageLink,
  categoryPageName,
  brandLink,
  brandName,
  categoryCond,
  category,
}: BottomRightPanelProps) {
  return (
    <BottomRightSection
      fromCategory={fromCategory}
      categoryLink={categoryLink}
      categoryName={categoryName}
      from={from}
      offerLink={offerLink}
      offerName={offerName}
      categoryPageCond={categoryPageCond}
      categoryPageLink={categoryPageLink}
      categoryPageName={categoryPageName}
      brandLink={brandLink}
      brandName={brandName}
      categoryCond={categoryCond}
      category={category}
    />
  );
}
