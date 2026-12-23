import { flushSync } from "react-dom";
import type { ThemeToggleOrigin } from "@/types/store";

// Guards against rapid double-clicks while a view transition runs (was a ref
// in the provider; there is only ever one dashboard provider mounted).
let isTransitioning = false;

export const isThemeTransitioning = (): boolean => isTransitioning;

// Element-like target with getBoundingClientRect (event.currentTarget/target).
const hasRect = (value: unknown): value is Element => value instanceof Element;

/** Centre of the clicked control, else the pointer, else the middle of the screen. */
export function themeRippleOrigin(event?: ThemeToggleOrigin | null) {
  let x = typeof window !== "undefined" ? window.innerWidth / 2 : 0;
  let y = typeof window !== "undefined" ? window.innerHeight / 2 : 0;

  const target = event?.currentTarget || event?.target;
  if (target && hasRect(target)) {
    const rect = target.getBoundingClientRect();
    x = rect.left + rect.width / 2;
    y = rect.top + rect.height / 2;
  } else if (event?.clientX && event?.clientY) {
    x = Number(event.clientX);
    y = Number(event.clientY);
  }

  return { x, y };
}

export function canAnimateTheme(): boolean {
  return typeof document !== "undefined" && "startViewTransition" in document && !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

/** Reveals the new theme as a circle growing from (x, y). */
export function runThemeRipple({ x, y }: { x: number; y: number }, applyTheme: () => void): void {
  isTransitioning = true;

  const endRadius = Math.hypot(Math.max(x, window.innerWidth - x), Math.max(y, window.innerHeight - y)) + 25;

  document.documentElement.style.setProperty("--theme-origin-x", `${x}px`);
  document.documentElement.style.setProperty("--theme-origin-y", `${y}px`);
  document.documentElement.style.setProperty("--theme-end-radius", `${endRadius}px`);

  const transition = document.startViewTransition(() => {
    flushSync(() => {
      applyTheme();
    });
  });

  transition.ready.then(() => {
    const clipPath = [`circle(0px at ${x}px ${y}px)`, `circle(${endRadius}px at ${x}px ${y}px)`];

    document.documentElement.animate(
      { clipPath },
      {
        duration: 650,
        easing: "cubic-bezier(0.22, 1, 0.36, 1)",
        pseudoElement: "::view-transition-new(root)",
      },
    );
  });

  transition.finished.finally(() => {
    isTransitioning = false;
    document.documentElement.style.removeProperty("--theme-origin-x");
    document.documentElement.style.removeProperty("--theme-origin-y");
    document.documentElement.style.removeProperty("--theme-end-radius");
  });
}
