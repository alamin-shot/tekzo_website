import { ArrowUpDown } from "lucide-react";
import { BUTTON, MAX_COMPARE } from "@/data/Showcase/showcase.data";
import { useCompareTray } from "@/stores/compareTray.store";
import { useShowcaseStore } from "@/stores/showcase.store";
import type { ClawProps } from "@/types/components/FeaturedProducts/claw.types";

/** Everything is grabbed: the first of them side by side, as many as the compare list takes. Below 1024 px it has its own row. */
export default function PicksButton({ products }: ClawProps) {
  const compare = () => {
    const { items, add } = useCompareTray.getState();
    if (items.length < 2) products.forEach(add);
    useShowcaseStore.getState().openCompare();
  };
  return (
    <button type="button" onClick={compare} aria-haspopup="dialog" className={`${BUTTON.dark} h-[54px] gap-2 whitespace-nowrap px-6 text-base max-lg:order-last max-lg:col-span-full max-sm:h-12`}>
      <ArrowUpDown className="size-[1.1em]" strokeWidth={1.8} aria-hidden />Compare {Math.min(MAX_COMPARE, products.length)} picks
    </button>
  );
}
