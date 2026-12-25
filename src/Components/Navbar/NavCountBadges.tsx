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
import { mediaSrc } from "@/helpers/media";

// Large screen: wishlist + cart + account icons with live badges
export function NavCountBadgesLg({ isLoggedIn, user }: NavBadgesProps) {
  const { cartCount, wishlistCount } = useCounter();
  const profilePicture = rec(user)?.profile_picture;

  return (
    <div className="flex gap-5 xl:gap-6">
      <PreFetchLink prefetch={false} href={isLoggedIn ? "/dashboard/dashboard" : "/login"} className="nav-item" aria-label="User account" data-nav-item="account" data-nav-still="">
        {isLoggedIn && profilePicture ? (
          <Image src={mediaSrc(profilePicture)} alt="User profile" width={32} height={32} className="w-8 h-8 rounded-full object-cover" />
        ) : (
          <BiUser className="nav-icon" />
        )}
      </PreFetchLink>
      <PreFetchLink
        prefetch={false}
        href={isLoggedIn ? "/dashboard/wishlist" : "/login"}
        className="relative nav-item"
        aria-label={`Wishlist, ${wishlistCount} items`}
        data-nav-item="wishlist"
        data-nav-still=""
      >
        <SlHeart className="nav-icon" />
        <span className="absolute -bottom-1 -right-1.5 bg-white! text-black! w-4 h-4 rounded-full text-[10px] flex justify-center items-center">{wishlistCount}</span>
      </PreFetchLink>

      <PreFetchLink prefetch={false} href={isLoggedIn ? "/dashboard/my-bag" : "/checkout"} className="relative nav-item" aria-label={`Shopping bag, ${cartCount} items`} data-nav-item="cart" data-nav-still="">
        <BsBag className="nav-icon" />
        <span className="absolute -bottom-1 -right-1.5 bg-white! text-black! w-4 h-4 rounded-full text-[10px] flex justify-center items-center">{cartCount}</span>
      </PreFetchLink>
    </div>
  );
}

// Small screen: cart badge only
export function NavCartBadgeSm({ isLoggedIn }: NavBadgesProps) {
  const { cartCount } = useCounter();

  return (
    <PreFetchLink prefetch={false} href={isLoggedIn ? "/dashboard/my-bag" : "/checkout"} className="relative nav-item" aria-label={`Cart, ${cartCount} items`} data-nav-item="cart">
      <BsBag className="nav-icon" />
      <p>Cart</p>
      <span aria-hidden className="absolute z-[3002] bottom-4 -right-1.5 bg-primary! text-white! w-4 h-4 rounded-full text-[9px] flex justify-center items-center">{cartCount}</span>
    </PreFetchLink>
  );
}
