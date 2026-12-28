import { useCallback, useEffect, useRef, useState } from "react";
import type { ConfettiLook } from "@/helpers/Showcase/confetti";
import type { SceneSound } from "@/helpers/Showcase/sceneSound";

/** Confetti and sound of a scene: both are downloaded when first used, and sound is off until asked for. */
export function useSceneEffects() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const stop = useRef<(() => void) | undefined>(undefined);
  const [soundOn, setSoundOn] = useState(false);

  useEffect(() => () => stop.current?.(), []);

  /** From the left edge of `target`; `lift` moves the start up, as a share of the scene's height. */
  const confetti = useCallback(async (target: Element | null | undefined, lift = 0, look?: ConfettiLook) => {
    const { burst } = await import("@/helpers/Showcase/confetti");
    const canvas = canvasRef.current;
    if (!canvas || !target) return;
    const [scene, place] = [canvas.getBoundingClientRect(), target.getBoundingClientRect()];
    stop.current?.();
    stop.current = burst(canvas, { x: (place.left - scene.left) / scene.width, y: (place.top - scene.top) / scene.height - lift }, look);
  }, []);

  const sound = async (name: SceneSound) => {
    if (soundOn) (await import("@/helpers/Showcase/sceneSound")).playSound(name);
  };

  return { canvasRef, confetti, sound, soundOn, toggleSound: () => setSoundOn((on) => !on) };
}
