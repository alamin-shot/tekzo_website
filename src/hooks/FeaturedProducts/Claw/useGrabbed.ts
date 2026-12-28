import { useCallback, useEffect, useState } from "react";
import { GRABBED_KEY } from "@/data/FeaturedProducts/Claw/claw.data";
import { addToVisitList, readVisitList } from "@/helpers/Showcase/visitList.helpers";
import type { ShowcaseProduct } from "@/types/components/Showcase/showcase.types";

/** What was lifted out during this visit, and the product shown in the bar under the machine. */
export function useGrabbed(products: ShowcaseProduct[]) {
  const [grabbed, setGrabbed] = useState<string[]>([]);
  const [chosen, setChosen] = useState(0);

  useEffect(() => {
    const before = readVisitList(GRABBED_KEY).filter((slug) => products.some((product) => product.slug === slug));
    if (!before.length) return;
    // Storage can only be read after the server's HTML has been taken over
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setGrabbed(before);
    setChosen(products.findIndex(({ slug }) => slug === before[before.length - 1]));
  }, [products]);

  const keep = useCallback((index: number) => {
    const { slug } = products[index];
    addToVisitList(GRABBED_KEY, slug);
    setGrabbed((now) => (now.includes(slug) ? now : [...now, slug]));
    setChosen(index);
  }, [products]);

  return { grabbed, chosen, setChosen, keep };
}
