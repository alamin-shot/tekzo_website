import type { NavUser } from "@/types/auth";
import hasAuthCookie from "@/utils/hasAuthCookie";
import { CACHE_KEY } from "@/Components/Navbar/NavAuthClient/navAuthClient.data";

export function readCachedUser(): NavUser {
  if (!hasAuthCookie()) return null;
  try {
    const cached = localStorage.getItem(CACHE_KEY);
    const parsed: unknown = cached ? JSON.parse(cached) : null;
    return parsed;
  } catch {
    return null;
  }
}
