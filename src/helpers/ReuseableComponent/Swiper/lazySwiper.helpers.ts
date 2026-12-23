import { rec } from "@/lib/json";

// Mirrors swiper/react's needsNavigation/needsPagination/needsScrollbar:
// a container div is rendered only when the param is enabled and no
// external element was given.
export function needs(param: unknown, keys: string[]): boolean {
  if (!param) return false;
  if (param === true) return true;
  return keys.every((k) => typeof rec(param)?.[k] === "undefined");
}
