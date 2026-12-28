import { MAX_COMPARE } from "@/data/Showcase/showcase.data";
import { useCompareTray } from "@/stores/compareTray.store";
import { useShowcaseStore } from "@/stores/showcase.store";
import type { ShowcaseProduct } from "@/types/components/Showcase/showcase.types";

export function useCompareToggle(product: ShowcaseProduct) {
  const isIn = useCompareTray((s) => s.items.some(({ slug }) => slug === product.slug));

  const toggle = () => {
    const { add, remove } = useCompareTray.getState();
    const { say } = useShowcaseStore.getState();
    if (isIn) {
      remove(product.slug);
      say(`${product.name} is out of your compare list.`);
    } else if (add(product)) {
      const count = useCompareTray.getState().items.length;
      say(count > 1 ? `${count} products ready to compare.` : "Added. Pick another one to compare it with.", count > 1 ? { next: "compare" } : {});
    } else {
      say(`You can compare ${MAX_COMPARE} products. Remove one first.`, { tone: "error", next: "compare" });
    }
  };

  return { isIn, toggle };
}
