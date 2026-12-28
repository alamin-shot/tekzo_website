import { useEffect, useRef } from "react";
import { useSceneEffects } from "@/hooks/Showcase/useSceneEffects";

/** A short burst of paper behind the lifted product, once, and not for people who asked for less motion. */
export function useGrabParty() {
  const { canvasRef, confetti } = useSceneEffects();
  const markRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    void confetti(markRef.current, 0, "paper");
  }, [confetti]);

  return { canvasRef, markRef };
}
