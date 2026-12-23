"use client";

import { BiUser } from "react-icons/bi";
import { GoGift } from "react-icons/go";
import Image from "next/image";
import { MdKeyboardArrowUp } from "react-icons/md";
import PreFetchLink from "../ReuseableComponent/CustomUIComponent/PreFetchLink";
import NavHoverEffect from "./NavFunction/NavHoverEffect";
import { NavCountBadgesLg, NavCartBadgeSm } from "./NavCountBadges";
import { mediaSrc } from "@/lib/media";
import { useNavbarAuthSection } from "@/Components/Navbar/NavbarAuthSection/hooks/useNavbarAuthSection";

// Only used by the unused Navbar.tsx (AUDIT_NOTES N14). Converted as-is.
export default function NavbarAuthSection() {
  const { isLoggedIn, profilePicture, user } = useNavbarAuthSection();

  return (
    <div className="w-full">
      {/* small screen */}
      <div className="flex w-full justify-around lg:hidden">
        <NavCartBadgeSm isLoggedIn={isLoggedIn} />
        <PreFetchLink href={isLoggedIn ? "/dashboard/dashboard" : "/login"} className="nav-item">
          {isLoggedIn && profilePicture ? (
            <Image src={mediaSrc(profilePicture)} alt="User profile" width={32} height={32} className="w-6 h-6 rounded-full object-cover" />
          ) : (
            <BiUser className="nav-icon" />
          )}
          <p className={`${isLoggedIn ? "pb-1 leading-tight" : "pb-0"}`}>Account</p>
        </PreFetchLink>
      </div>

      {/* large screen */}
      <div className="hidden lg:flex justify-around">
        <NavHoverEffect title={"company profile"}>
          <span className="nav-item-lg py-1">
            Company Profile <MdKeyboardArrowUp className="text-2xl" />
          </span>
        </NavHoverEffect>
        <PreFetchLink href={"/used-device"} className="nav-item group" style={{ flexDirection: "row" }}>
          <p className="text-sm mr-1 group-hover:text-[#ee8045] duration-300">Used Device</p>
        </PreFetchLink>
        <PreFetchLink href={"/shop/offer"} className="nav-item group" style={{ flexDirection: "row" }}>
          <p className="text-sm mr-1 group-hover:text-[#ee8045] duration-300">Offers</p>
          <GoGift className="text-[21px] group-hover:text-[#ee8045] duration-300" />
        </PreFetchLink>
        <NavCountBadgesLg isLoggedIn={isLoggedIn} user={user} />
      </div>
    </div>
  );
}
