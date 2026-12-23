import { lengthOf } from "@/lib/json";
import { useRef, useState, useEffect } from "react";
import type { Transition } from "framer-motion";

interface UseVideoTrackParams {
  products: unknown;
}

export function useVideoTrack({ products }: UseVideoTrackParams) {
  // `products.length`: throws for a missing list; a non-number length gives NaN as before.
  if (products === null || products === undefined) throw new TypeError("Cannot read properties of undefined (reading 'length')");
  const n = Number(lengthOf(products));
  const containerRef = useRef<HTMLDivElement>(null);
  const [cw, setCw] = useState(0);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    setCw(el.offsetWidth);
    const ro = new ResizeObserver(() => setCw(el.offsetWidth));
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  const SPRING: Transition = { type: "spring", stiffness: 400, damping: 38, mass: 0.7 };
  const GAP = 17.5;

  // ─── CONTROL MODAL CONTENT: Adjust these values to control modal size for different devices ───
  const CENTER_H = Math.min(
    typeof window !== "undefined" ? window.innerHeight * 0.88 : 580,
    580,
  );

  // Scale factor for 2xl devices (screens >= 1536px): reduces to 75% of normal size
  // Adjust this multiplier to control 2xl device modal size (0.75 = 75%, 0.85 = 85%, etc.)
  const is2xl = typeof window !== "undefined" && window.innerWidth >= 1536;
  const scale2xl = is2xl ? 0.75 : 1;

  const REDUCED_CENTER_H = CENTER_H * 0.96 * scale2xl; // 20% bigger than before (0.8 * 1.2 = 0.96)
  const SIDE_H = REDUCED_CENTER_H * 0.8;
  const sideW = SIDE_H * (3 / 5);

  const videoW = REDUCED_CENTER_H * (3 / 5);
  const sidePanelW = REDUCED_CENTER_H * (2 / 3);
  const centerW = videoW + sidePanelW;
  const centerLeft = (cw - centerW) / 2;

  const xForDiff = (diff: number) => {
    if (diff === 0) return centerLeft;
    if (diff === -1) return centerLeft - GAP - sideW;
    if (diff === 1) return centerLeft + centerW + GAP;
    return diff < 0
      ? centerLeft - GAP - sideW + (diff + 1) * (sideW + GAP) - 300
      : centerLeft + centerW + GAP + (diff - 1) * (sideW + GAP) + 300;
  };

  return {
    containerRef, cw, n, xForDiff, centerW, sideW, SPRING, REDUCED_CENTER_H, videoW,
    sidePanelW, SIDE_H,
  };
}
