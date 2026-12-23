import { useEffect, useRef, useLayoutEffect } from "react";
import { rec } from "@/lib/json";
import type { useSidebarState } from "@/Components/Dashboard/Sidebar/hooks/useSidebarState";

interface UseSidebarTooltipParams {
  sidebarState: ReturnType<typeof useSidebarState>;
  user: unknown;
}

export function useSidebarTooltip({ sidebarState, user }: UseSidebarTooltipParams) {
  const {
    syncedUser, setSyncedUser, setProfileUser, isSidebarCollapsed, hoveredTooltip,
    setHoveredTooltip, pathname,
  } = sidebarState;

  if (user !== syncedUser) {
    setSyncedUser(user);
    setProfileUser(user);
  }

  useEffect(() => {
    // `{ ...prev, ...event.detail }` — Object.assign({}, x) copies what spread copies.
    const handleProfileUpdate = (event: Event) => {
      const detail = event instanceof CustomEvent ? event.detail : rec(event)?.detail;
      if (detail) {
        setProfileUser((prev: unknown) => ({ ...Object.assign({}, prev), ...Object.assign({}, detail) }));
      }
    };
    window.addEventListener("userProfileUpdated", handleProfileUpdate);
    return () => {
      window.removeEventListener("userProfileUpdated", handleProfileUpdate);
    };
  }, [setProfileUser]);

  // Clear tooltip if sidebar expands
  if (!isSidebarCollapsed && hoveredTooltip !== null) {
    setHoveredTooltip(null);
  }

  const cleanPath = pathname?.split("?")[0]?.replace(/\/$/, "") || "/dashboard";

  // Sliding highlight behind the active menu item (style only): measure the
  // active link inside the nav and clip the pill to it; CSS animates clip-path.
  const navRef = useRef<HTMLElement>(null);
  const pillRef = useRef<HTMLSpanElement>(null);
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
      // first placement appears without sliding in from the top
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
    // the groups slide in on first load; measure again once they settle
    nav.addEventListener("animationend", place);
    return () => {
      ro.disconnect();
      nav.removeEventListener("animationend", place);
    };
  }, [cleanPath]);

  return { cleanPath, navRef, pillRef };
}
