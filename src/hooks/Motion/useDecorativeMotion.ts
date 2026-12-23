import { useEffect } from "react";

const SETTLE_MS = 1500;

/**
 * Starts the endless decorative animations (fireworks, glows, cart ring) once
 * the page has loaded and gone quiet, by setting <html data-motion="on">.
 * Before that they compete with loading and hydration for the main thread.
 */
export function useDecorativeMotion(): void {
  useEffect(() => {
    let timer: ReturnType<typeof setTimeout> | undefined;
    const start = () => {
      timer = setTimeout(() => {
        const on = () => document.documentElement.setAttribute("data-motion", "on");
        if (typeof requestIdleCallback === "function") requestIdleCallback(on, { timeout: 3000 });
        else on();
      }, SETTLE_MS);
    };
    if (document.readyState === "complete") start();
    else window.addEventListener("load", start, { once: true });
    return () => {
      window.removeEventListener("load", start);
      clearTimeout(timer);
    };
  }, []);
}
