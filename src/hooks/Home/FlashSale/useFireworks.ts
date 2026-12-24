import { useEffect, useRef } from "react";
import { useAfterLoad } from "@/hooks/useAfterLoad";
import type { FireworksMessage } from "@/types/fireworks";

/**
 * Plays the fireworks inside the returned box while it is on screen. They are
 * drawn by a worker, which starts after the page has loaded. Nothing is shown to
 * visitors who prefer less motion, or in a browser without OffscreenCanvas.
 */
export function useFireworks() {
  const boxRef = useRef<HTMLDivElement>(null);
  const isLoaded = useAfterLoad();

  useEffect(() => {
    const box = boxRef.current;
    if (!box || !isLoaded || typeof OffscreenCanvas === "undefined") return;
    const canvas = document.createElement("canvas");
    if (!canvas.transferControlToOffscreen || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let worker: Worker | undefined;

    const start = () => {
      canvas.style.cssText = "display:block;width:100%;height:100%";
      box.append(canvas);
      const offscreen = canvas.transferControlToOffscreen();
      worker = new Worker(new URL("../../../helpers/Home/FlashSale/fireworks.worker.ts", import.meta.url), { type: "module" });
      worker.postMessage({ canvas: offscreen } satisfies FireworksMessage, [offscreen]);
      resize.observe(box);
    };
    const resize = new ResizeObserver(([{ contentRect }]) => {
      const { width, height } = contentRect;
      const scale = Math.min(window.devicePixelRatio, 2);
      if (width && height) worker?.postMessage({ size: { width, height, scale } } satisfies FireworksMessage);
    });
    const view = new IntersectionObserver((entries) => {
      const isPlaying = entries[entries.length - 1].isIntersecting;
      if (isPlaying && !worker) start();
      worker?.postMessage({ isPlaying } satisfies FireworksMessage);
    }, { threshold: 0.05 });
    view.observe(box);

    return () => {
      view.disconnect();
      resize.disconnect();
      worker?.terminate();
      canvas.remove();
    };
  }, [isLoaded]);

  return boxRef;
}
