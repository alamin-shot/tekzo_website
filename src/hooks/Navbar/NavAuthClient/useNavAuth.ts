import { useState, useLayoutEffect, useEffect } from "react";
import type { NavUser } from "@/types/auth";
import { usePathname } from "next/navigation";
import { readCachedUser } from "@/helpers/Navbar/NavAuthClient/navAuthClient.helpers";
import { getAuthUser } from "@/services/customer/getAuthUser";
import { CACHE_KEY } from "@/data/Navbar/NavAuthClient/navAuthClient.data";
import { rec } from "@/lib/json";

export function useNavAuth() {
  // Must start identical on server and client (null) or React throws a
  // hydration mismatch — the cached profile is seeded in useLayoutEffect
  // below instead, which only runs client-side but fires before paint so
  // there's still no visible flash of the generic icon.
  const [user, setUser] = useState<NavUser>(null);
  const pathname = usePathname();

  useLayoutEffect(() => {
    const cached = readCachedUser();
    // eslint-disable-next-line react-hooks/set-state-in-effect -- deliberate: seed from localStorage before first paint without a hydration mismatch (see above)
    if (cached) setUser(cached);
  }, []);

  // re-check on every route change, not just first mount — the layout (and
  // this component) persists across the client-side redirect after login,
  // so a mount-only effect would keep showing the pre-login state
  // (KNOWN BUG #6: one of the three profile fetches per dashboard navigation)
  useEffect(() => {
    getAuthUser()
      .then((data) => {
        setUser(data);
        try {
          if (data) localStorage.setItem(CACHE_KEY, JSON.stringify(data));
          else localStorage.removeItem(CACHE_KEY);
        } catch {}
      })
      .catch(() => setUser(null));
  }, [pathname]);

  useEffect(() => {
    // `{ ...prev, ...event.detail }` — Object.assign({}, x) copies what spread copies.
    const handleProfileUpdate = (event: Event) => {
      const detail = event instanceof CustomEvent ? event.detail : rec(event)?.detail;
      if (detail) {
        setUser((prev: NavUser) => ({ ...Object.assign({}, prev), ...Object.assign({}, detail) }));
      }
    };

    window.addEventListener("userProfileUpdated", handleProfileUpdate);
    return () => {
      window.removeEventListener("userProfileUpdated", handleProfileUpdate);
    };
  }, []);

  const isLoggedIn = !!user;
  const profilePicture = rec(user)?.profile_picture;

  return { isLoggedIn, profilePicture, user };
}
