import { useEffect, useRef, useState } from "react";
import type { MouseEvent } from "react";
import type { DealNavItem } from "@/types/components/FlashSale/deals.types";
import { useLiveDeals } from "@/hooks/FlashSale/Deals/useLiveDeals";
import { useNowSeconds } from "@/hooks/useNowSeconds";
import { ALL_DEALS_ID, dealAnchor } from "@/data/FlashSale/dealAnchors.data";

/** Which deal is on screen, and scrolling to one. */
export function useDealNav(deals: DealNavItem[]) {
  const live = useLiveDeals(deals);
  const now = useNowSeconds();
  const [active, setActive] = useState(ALL_DEALS_ID);
  const navRef = useRef<HTMLElement>(null);
  const anchors = live.map((deal) => dealAnchor(deal.slug)).join(" ");

  useEffect(() => {
    const onScreen = new Set<string>();
    // A thin band under the sticky row: the section crossing it is the current one.
    const observer = new IntersectionObserver((entries) => {
      for (const { target, isIntersecting } of entries) {
        if (isIntersecting) onScreen.add(target.id);
        else onScreen.delete(target.id);
      }
      setActive([...onScreen][0] ?? ALL_DEALS_ID);
    }, { rootMargin: "-25% 0px -70% 0px" });
    for (const id of anchors.split(" ")) {
      const section = document.getElementById(id);
      if (section) observer.observe(section);
    }
    return () => observer.disconnect();
  }, [anchors]);

  // Phones: the row is wider than the screen, so bring the marked button into it.
  useEffect(() => {
    const nav = navRef.current;
    const button = nav?.querySelector<HTMLElement>("[aria-current]");
    if (!nav || !button) return;
    nav.scrollTo({ left: button.offsetLeft - (nav.clientWidth - button.offsetWidth) / 2, behavior: "smooth" });
  }, [active]);

  const goTo = (event: MouseEvent<HTMLAnchorElement>, id: string) => {
    const section = document.getElementById(id);
    if (!section) return;
    event.preventDefault();
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    section.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" });
  };

  return { live, now, active, goTo, navRef };
}
