"use client";

import { useEffect, useLayoutEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { BiUser } from "react-icons/bi";
import { MdKeyboardArrowUp } from "react-icons/md";
import { GoGift } from "react-icons/go";
import Image from "next/image";
import type { NavUser } from "@/types/auth";
import { getAuthUser } from "@/utils/getAuthUser";
import hasAuthCookie from "@/utils/hasAuthCookie";
import { rec } from "@/lib/json";
import { str } from "@/lib/render";
import PreFetchLink from "../ReuseableComponent/CustomUIComponent/PreFetchLink";
import { NavCountBadgesLg, NavCartBadgeSm } from "./NavCountBadges";
import NavHoverEffect from "./NavFunction/NavHoverEffect";
import { mediaSrc } from "@/lib/media";

const CACHE_KEY = "cachedNavUser";

function readCachedUser(): NavUser {
  if (!hasAuthCookie()) return null;
  try {
    const cached = localStorage.getItem(CACHE_KEY);
    const parsed: unknown = cached ? JSON.parse(cached) : null;
    return parsed;
  } catch {
    return null;
  }
}

export default function NavAuthClient() {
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

  return (
    <>
      {/* Small screen: cart + account */}
      <div className="flex w-full justify-evenly lg:hidden">
        <NavCartBadgeSm isLoggedIn={isLoggedIn} />
        <PreFetchLink prefetch={false} href={isLoggedIn ? "/dashboard/dashboard" : "/login"} className="nav-item">
          {isLoggedIn && profilePicture ? (
            <Image src={mediaSrc(profilePicture)} alt="User profile" width={32} height={32} className="w-6 h-6 rounded-full object-cover" />
          ) : (
            <BiUser className="nav-icon" />
          )}
          <p className={`${isLoggedIn ? "pb-1 leading-tight" : "pb-0"}`}>Account</p>
        </PreFetchLink>
      </div>

      {/* Large screen: company profile + offers + user badges */}
      <div className="hidden lg:flex justify-around gap-3 w-full xl:pr-8">
        <PreFetchLink prefetch={false} href={"/shop/offer"} className="nav-item group" style={{ flexDirection: "row" }}>
          <p className="text-[13px] xl:text-sm mr-1 group-hover:text-[#ee8045] duration-300">Offers</p>
          <GoGift className="text-[21px] group-hover:text-[#ee8045] duration-300" />
        </PreFetchLink>
        <NavHoverEffect title={"usedDevice"}>
          <PreFetchLink prefetch={false} href={"/marketplace"} className="nav-item-lg py-1">
            Marketplace
            <MdKeyboardArrowUp className="text-2xl" />
          </PreFetchLink>
        </NavHoverEffect>
        <NavHoverEffect title={"discovery"}>
          <PreFetchLink className="nav-item-lg py-1 " prefetch={false} href={"/discovery"}>
            Discovery
            <MdKeyboardArrowUp className="text-2xl" />
          </PreFetchLink>
        </NavHoverEffect>

        <NavCountBadgesLg isLoggedIn={isLoggedIn} user={user} />
      </div>
    </>
  );
}
