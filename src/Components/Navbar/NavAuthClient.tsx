"use client";

import { BiUser } from "react-icons/bi";
import { MdKeyboardArrowUp } from "react-icons/md";
import { GoGift } from "react-icons/go";
import Image from "next/image";
import PreFetchLink from "../ReuseableComponent/CustomUIComponent/PreFetchLink";
import { NavCountBadgesLg, NavCartBadgeSm } from "./NavCountBadges";
import NavHoverEffect from "./NavFunction/NavHoverEffect";
import { mediaSrc } from "@/helpers/media";
import { useNavAuth } from "@/hooks/Navbar/NavAuthClient/useNavAuth";

export default function NavAuthClient() {
  const { isLoggedIn, profilePicture, user } = useNavAuth();

  return (
    <>
      {/* Small screen: cart + account */}
      <div className="grid grid-cols-2 justify-items-center lg:hidden">
        <NavCartBadgeSm isLoggedIn={isLoggedIn} />
        <PreFetchLink prefetch={false} href={isLoggedIn ? "/dashboard/dashboard" : "/login"} className="nav-item" data-nav-item="account">
          {isLoggedIn && profilePicture ? (
            <Image src={mediaSrc(profilePicture)} alt="User profile" width={32} height={32} className="w-6 h-6 rounded-full object-cover" />
          ) : (
            <BiUser className="nav-icon" />
          )}
          <p className={`${isLoggedIn ? "pb-1 leading-tight" : "pb-0"}`}>Account</p>
        </PreFetchLink>
      </div>

      {/* Large screen: company profile + offers + user badges */}
      <div className="hidden lg:flex justify-around gap-3 w-full pr-3 xl:pr-8">
        <PreFetchLink prefetch={false} href={"/shop/offer"} className="nav-item" data-nav-item="offers" style={{ flexDirection: "row" }}>
          <p className="text-[13px] xl:text-sm mr-1">Offers</p>
          <GoGift className="text-[21px]" />
        </PreFetchLink>
        <NavHoverEffect title={"usedDevice"}>
          <PreFetchLink prefetch={false} href={"/marketplace"} className="nav-item-lg py-1" data-nav-item="marketplace">
            Marketplace
            <MdKeyboardArrowUp className="text-2xl" />
          </PreFetchLink>
        </NavHoverEffect>
        <NavHoverEffect title={"discovery"}>
          <PreFetchLink className="nav-item-lg py-1" prefetch={false} href={"/discovery"} data-nav-item="discovery">
            Discovery
            <MdKeyboardArrowUp className="text-2xl" />
          </PreFetchLink>
        </NavHoverEffect>

        <NavCountBadgesLg isLoggedIn={isLoggedIn} user={user} />
      </div>
    </>
  );
}
