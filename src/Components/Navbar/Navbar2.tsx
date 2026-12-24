import Image from "next/image";
import type { CompanySettingProps } from "@/types/props/layout";
import NavAuthClient from "./NavAuthClient";
import PreFetchLink from "../ReuseableComponent/CustomUIComponent/PreFetchLink";
import { getCategories, getBrands } from "@/services/api";
import { rec } from "@/lib/json";
import { mediaSrc } from "@/helpers/media";
import { navItems } from "@/data/Navbar/Navbar2/navItems";
import LeftSideMenu from "@/Components/Navbar/Navbar2/LeftSideMenu";

const Navbar2 = async ({ companySetting }: CompanySettingProps) => {
  const [categories, brands] = await Promise.all([getCategories(), getBrands()]);
  const ecommerceType = process.env.NEXT_PUBLIC_ECOMMERCE_TYPE;

  return (
    <nav className="site-nav xl:mb-1.5 lg:mx-25 2xl:mx-30 px-3 flex justify-between items-center fixed bottom-3 left-0 right-0 z-[3000] ">
      {/* Left side menu container */}
      <LeftSideMenu
        categories={navItems(categories, "logo")}
        brands={navItems(brands, "primary_logo")}
        companySetting={companySetting}
        ecommerceType={ecommerceType}
      />

      {/* FIXED MIDDLE LOGO/SVG AREA */}
      <div className="relative w-max h-[48.5px] flex items-center shrink-0 pb-1 ">
        {/* The SVG only cuts the shape; the colour is the same CSS colour as both
            sides, so the bar stays one piece (see .site-nav in globals.css). */}
        <div
          aria-hidden
          className="shrink-0 aspect-[162/64] h-[64px] lg:h-[53px] bg-[#002620]! mask-[url(/navbar/navbar-middle.svg)] mask-size-[100%_100%] mask-no-repeat"
        />
        <PreFetchLink prefetch={false} href={"/"}>
          <Image
            src={mediaSrc(rec(companySetting)?.company_logo)}
            alt="logo"
            width={40}
            height={40}
            className="absolute left-1/2 -translate-x-1/2 -top-[0px] lg:top-1 ml-0.5 w-10 lg:w-9"
            loading="lazy"
          />
        </PreFetchLink>

        <div className="absolute left-1/2 -translate-x-1/2 top-[26px] lg:top-6 nav-item-lg">
          <PreFetchLink prefetch={false} href={"/"} className={``}>
            Home
          </PreFetchLink>
        </div>
      </div>

      {/* Right side menu container */}
      <div className="w-full flex items-center bg-[#002620]! h-[60px] lg:h-[50px] rounded-tl-full lg:rounded-tl-none rounded-r-full z-10 -ml-10 lg:-ml-0.5">
        <div className="w-full">
          <NavAuthClient />
        </div>
      </div>
    </nav>
  );
};

export default Navbar2;
