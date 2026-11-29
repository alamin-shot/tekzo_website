import { useSyncExternalStore } from "react";

const nowSeconds = () => Math.floor(Date.now() / 1000);

function subscribe(onTick: () => void) {
  const id = setInterval(onTick, 1000);
  return () => clearInterval(id);
}

/**
 * The current Unix time in whole seconds, re-rendering once a second.
 * `null` on the server and during hydration so countdowns never render a
 * server/client mismatch; they show their placeholder until the first
 * client render.
 */
export function useNowSeconds(): number | null {
  return useSyncExternalStore(subscribe, nowSeconds, () => null);
}
