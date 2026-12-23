import { useLayoutEffect } from "react";
import type { useAffiliateSidebarState } from "@/Components/Affiliate/AffiliateSidebar/hooks/useAffiliateSidebarState";

type UseAffiliateSidebarEffectsParams = Pick<
  ReturnType<typeof useAffiliateSidebarState>,
  | "navRef" | "pillRef" | "cleanPath" | "isSidebarCollapsed"
>;

export function useAffiliateSidebarEffects({ navRef, pillRef, cleanPath, isSidebarCollapsed }: UseAffiliateSidebarEffectsParams) {
  useLayoutEffect(() => {
    const nav = navRef.current;
    const pill = pillRef.current;
    if (!nav || !pill) return;
    const place = () => {
      const active = nav.querySelector<HTMLElement>('.dash-nav-item[data-active="true"]');
      if (!active) {
        pill.classList.remove("is-ready");
        return;
      }
      const n = nav.getBoundingClientRect();
      const a = active.getBoundingClientRect();
      const top = a.top - n.top;
      const left = a.left - n.left;
      pill.style.clipPath = `inset(${top}px ${n.width - left - a.width}px ${n.height - top - a.height}px ${left}px round 12px)`;
      if (!pill.classList.contains("is-ready")) {
        pill.style.transition = "none";
        void pill.offsetWidth;
        pill.style.transition = "";
        pill.classList.add("is-ready");
      }
    };
    place();
    const ro = new ResizeObserver(place);
    ro.observe(nav);
    nav.addEventListener("animationend", place);
    return () => {
      ro.disconnect();
      nav.removeEventListener("animationend", place);
    };
  }, [cleanPath, isSidebarCollapsed, navRef, pillRef]);
}
