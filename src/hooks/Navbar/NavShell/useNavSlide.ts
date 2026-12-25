import { useCallback, useEffect, useRef, type MouseEvent } from "react";
import { usePathname } from "next/navigation";
import { markNavItem } from "@/helpers/Navbar/NavShell/markNavItem";

/** How long TEKZO stays melted into the bar before it rises again. */
const MELT_MS = 260;

/**
 * Tells the nav where TEKZO belongs. It only writes --nav-x and attributes,
 * once per move; all the motion is CSS (src/app/styles/nav-slide.css).
 */
export function useNavSlide() {
  const navRef = useRef<HTMLElement>(null);
  const pathRef = useRef("/");
  const xRef = useRef(0);
  const timerRef = useRef<ReturnType<typeof setTimeout>>(undefined);
  const pathname = usePathname();

  const place = useCallback((glide: boolean) => {
    const nav = navRef.current;
    if (!nav) return;
    const x = markNavItem(nav, pathRef.current);
    if (x === xRef.current) return;
    xRef.current = x;
    nav.toggleAttribute("data-snap", !glide);
    nav.toggleAttribute("data-gliding", glide);
    nav.style.setProperty("--nav-x", `${x}px`);
    clearTimeout(timerRef.current);
    if (glide) timerRef.current = setTimeout(() => nav.removeAttribute("data-gliding"), MELT_MS);
  }, []);

  useEffect(() => {
    pathRef.current = pathname;
    place(true);
  }, [pathname, place]);

  // The bar or its labels changed size (rotation, late font): follow without gliding.
  useEffect(() => {
    const nav = navRef.current;
    if (!nav) return;
    const observer = new ResizeObserver(() => place(false));
    observer.observe(nav);
    nav.querySelectorAll("[data-nav-item]").forEach((item) => observer.observe(item));
    return () => {
      observer.disconnect();
      clearTimeout(timerRef.current);
      nav.removeAttribute("data-gliding");
    };
  }, [place]);

  /** Start moving on click instead of waiting for the page. Also gets clicks from the nav's own menus. */
  const handleClick = (event: MouseEvent) => {
    if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    const link = event.target instanceof Element ? event.target.closest("a") : null;
    if (!link || link.target === "_blank" || link.origin !== window.location.origin) return;
    pathRef.current = link.pathname;
    place(true);
  };

  return { navRef, handleClick };
}
