"use client";

import { BsBag } from "react-icons/bs";
import { SlHeart } from "react-icons/sl";
import { BiUser } from "react-icons/bi";
import Image from "next/image";
import type { NavBadgesProps } from "@/types/props/layout";
import { useCounter } from "@/context/CounterContext";
import { rec } from "@/lib/json";
import { str } from "@/lib/render";
import PreFetchLink from "../ReuseableComponent/CustomUIComponent/PreFetchLink";

// Hidden at 0; capped so large counts still fit the bubble
const badgeText = (count: number): string => (count > 99 ? "99+" : String(count));
const countOf = (count: unknown): number => Number(count) || 0;

// Large screen: wishlist + cart + account icons with live badges
export function NavCountBadgesLg({ isLoggedIn, user }: NavBadgesProps) {
  const { cartCount, wishlistCount } = useCounter();
  const profilePicture = rec(user)?.profile_picture;

  return (
    <div className="flex gap-6">
      <PreFetchLink prefetch={false} href={isLoggedIn ? "/dashboard/manage-account" : "/login"} className="nav-item" aria-label="User account">
        {isLoggedIn && profilePicture ? (
          <Image src={str(profilePicture) ?? ""} alt="User profile" width={32} height={32} className="w-8 h-8 rounded-full object-cover" />
        ) : (
          <BiUser className="nav-icon" />
        )}
      </PreFetchLink>
      <PreFetchLink
        prefetch={false}
        href={isLoggedIn ? "/dashboard/wishlist" : "/login"}
        className="relative nav-item"
        aria-label={`Wishlist, ${wishlistCount} items`}
      >
        <SlHeart className="nav-icon" />
        {countOf(wishlistCount) > 0 && (
          <span className="absolute -top-1.5 -right-2 bg-[#ee8045] text-white min-w-4 h-4 px-1 rounded-full text-[10px] font-medium flex justify-center items-center">{badgeText(countOf(wishlistCount))}</span>
        )}
      </PreFetchLink>

      <PreFetchLink prefetch={false} href={isLoggedIn ? "/dashboard/my-bag" : "/checkout"} className="relative nav-item" aria-label={`Shopping bag, ${cartCount} items`}>
        <BsBag className="nav-icon" />
        {countOf(cartCount) > 0 && (
          <span className="absolute -top-1.5 -right-2 bg-[#ee8045] text-white min-w-4 h-4 px-1 rounded-full text-[10px] font-medium flex justify-center items-center">{badgeText(countOf(cartCount))}</span>
        )}
      </PreFetchLink>
    </div>
  );
}

// Small screen: cart badge only
export function NavCartBadgeSm({ isLoggedIn }: NavBadgesProps) {
  const { cartCount } = useCounter();

  return (
    <PreFetchLink prefetch={false} href={isLoggedIn ? "/dashboard/my-bag" : "/checkout"} className="relative nav-item" aria-label={`Shopping cart, ${cartCount} items`}>
      <BsBag className="nav-icon" />
      <p>Cart</p>
      {countOf(cartCount) > 0 && (
        <span className="absolute bottom-4 -right-1.5 bg-primary text-white min-w-4 h-4 px-1 rounded-full text-[9px] flex justify-center items-center">{badgeText(countOf(cartCount))}</span>
      )}
    </PreFetchLink>
  );
}
