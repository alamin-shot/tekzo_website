import { useSyncExternalStore } from "react";

const subscribe = () => () => {};

/**
 * `false` on the server and during hydration, `true` once rendering in the
 * browser. Use it to gate portals and browser-only markup instead of a
 * `mounted` state flag set in an effect; the hydration behaviour is the same
 * (server markup first, then one client re-render).
 */
export function useIsClient(): boolean {
  return useSyncExternalStore(
    subscribe,
    () => true,
    () => false,
  );
}
