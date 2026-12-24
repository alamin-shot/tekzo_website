import { startTransition, useEffect, useState } from "react";
import { nextPaint } from "@/helpers/nextPaint";

/**
 * False on the server and while the page loads; true once the page has loaded
 * and the browser is idle, or right after the page has reacted to the
 * visitor's first touch, click or key press.
 * For things nobody sees yet (hidden slides), so they don't compete with the
 * hero image for a slow connection.
 */
export function useAfterLoad(): boolean {
  const [ready, setReady] = useState(false);

  useEffect(() => {
    let timer: ReturnType<typeof setTimeout> | undefined;
    let idle: number | undefined;
    // A transition: React does this work in small pieces and lets a tap go first.
    const done = () => startTransition(() => setReady(true));
    const afterTap = () => void nextPaint().then(done);
    const whenIdle = () => {
      // Safari has no requestIdleCallback
      if (typeof requestIdleCallback === "function") idle = requestIdleCallback(done, { timeout: 2000 });
      else timer = setTimeout(done, 200);
    };

    if (document.readyState === "complete") whenIdle();
    else window.addEventListener("load", whenIdle, { once: true });
    window.addEventListener("pointerdown", afterTap, { once: true, passive: true });
    window.addEventListener("keydown", afterTap, { once: true });

    return () => {
      window.removeEventListener("load", whenIdle);
      window.removeEventListener("pointerdown", afterTap);
      window.removeEventListener("keydown", afterTap);
      if (idle !== undefined) cancelIdleCallback(idle);
      clearTimeout(timer);
    };
  }, []);

  return ready;
}
