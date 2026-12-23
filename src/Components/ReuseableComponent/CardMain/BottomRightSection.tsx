import PreFetchLink from "@/Components/ReuseableComponent/CustomUIComponent/PreFetchLink";
import { requireString } from "@/lib/json";
import { nodeOf } from "@/lib/render";
import type { useCardMain } from "@/Components/ReuseableComponent/CardMain/hooks/useCardMain";

type BottomRightSectionProps = Pick<
  ReturnType<typeof useCardMain>,
  | "categoryPageCond" | "categoryCond"
> & {
  fromCategory: unknown;
  categoryLink: unknown;
  categoryName: unknown;
  from: unknown;
  offerLink: unknown;
  offerName: unknown;
  categoryPageLink: unknown;
  categoryPageName: unknown;
  brandLink: unknown;
  brandName: unknown;
  category: unknown;
};

export default function BottomRightSection({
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
}: BottomRightSectionProps) {
  return (
    <div className="absolute -bottom-px right-0 z-10 max-w-[55%] rounded-tl-2xl lg:rounded-tl-3xl bg-[#F4F5F6] pl-2.5 pr-2 pt-1.5 pb-1 lg:pl-4 lg:pr-4 lg:pt-2.5 lg:pb-1.5 text-[10px] lg:text-xs xl:text-sm font-medium text-[#0b666b]">
      <span aria-hidden className="pointer-events-none bg-[radial-gradient(circle_at_0_0,transparent_70.5%,#F4F5F6_71%)] absolute bottom-px right-full size-3 lg:size-5" />
      {/* truncate here, not on the notch: its overflow:hidden would clip the corner spans */}
      <span className="block truncate">
      {fromCategory ? (
        <PreFetchLink prefetch={false} href={`/brands/${requireString(categoryLink).toLowerCase()}`} className="capitalize hover:text-primary">
          {nodeOf(categoryName)}
        </PreFetchLink>
      ) : (
        nodeOf(fromCategory)
      )}
      {from === "offer" && (
        <PreFetchLink prefetch={false} href={`/brands/${requireString(offerLink).toLowerCase()}`} className="capitalize hover:text-primary">
          {nodeOf(offerName)}
        </PreFetchLink>
      )}
      {categoryPageCond ? (
        <PreFetchLink prefetch={false} href={`/brands/${categoryPageLink}`} className="capitalize hover:text-primary">
          {nodeOf(categoryPageName)}
        </PreFetchLink>
      ) : (
        nodeOf(categoryPageCond)
      )}
      {brandLink ? (
        <PreFetchLink prefetch={false} href={`/categories/${requireString(brandLink).toLowerCase()}`} className="capitalize hover:text-primary">
          {nodeOf(brandName)}
        </PreFetchLink>
      ) : (
        nodeOf(brandLink)
      )}
      {categoryCond ? (
        <PreFetchLink prefetch={false} href={`/categories/${categoryLink}`} className={`capitalize hover:text-primary ${from === "flashSale" ? "whitespace-nowrap" : ""}`}>
          {nodeOf(category)}
        </PreFetchLink>
      ) : (
        nodeOf(categoryCond)
      )}
      </span>
    </div>
  );
}
