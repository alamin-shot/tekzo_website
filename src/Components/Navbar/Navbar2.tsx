import Image from "next/image";
import { BsHouse } from "react-icons/bs";
import type { CompanySettingProps } from "@/types/props/layout";
import NavAuthClient from "./NavAuthClient";
import PreFetchLink from "../ReuseableComponent/CustomUIComponent/PreFetchLink";
import { getCategories, getBrands } from "@/services/api";
import { rec } from "@/lib/json";
import { mediaSrc } from "@/helpers/media";
import { navItems } from "@/data/Navbar/Navbar2/navItems";
import LeftSideMenu from "@/Components/Navbar/Navbar2/LeftSideMenu";
import NavBarShape from "@/Components/Navbar/Navbar2/NavBarShape";
import NavShell from "@/Components/Navbar/NavShell";

const Navbar2 = async ({ companySetting }: CompanySettingProps) => {
  const [categories, brands] = await Promise.all([getCategories(), getBrands()]);
  const ecommerceType = process.env.NEXT_PUBLIC_ECOMMERCE_TYPE;

  return (
    <NavShell>
      <NavBarShape />
      <PreFetchLink prefetch={false} href={"/"} className="nav-slide absolute left-1/2 -translate-x-1/2 -top-1 z-[3001]">
        <span className="nav-pill flex-center w-14 h-[29px] lg:w-[51px] lg:h-6 rounded-full bg-[#002620]!">
          <Image src={mediaSrc(rec(companySetting)?.company_logo)} alt="logo" width={40} height={40} className="w-10 lg:w-9" loading="lazy" />
        </span>
      </PreFetchLink>

      <LeftSideMenu
        categories={navItems(categories, "logo")}
        brands={navItems(brands, "primary_logo")}
        companySetting={companySetting}
        ecommerceType={ecommerceType}
      />

      {/* TEKZO starts here (data-under) and useNavSlide moves it from there */}
      <div className="relative flex-1 flex justify-center lg:flex-none lg:w-[90px] xl:w-[130px]">
        <div className="lg:hidden">
          <PreFetchLink prefetch={false} href={"/"} className="nav-item" data-nav-item="home" data-under="">
            <BsHouse className="nav-icon" />
            <p>Home</p>
          </PreFetchLink>
        </div>
        <div className="hidden lg:block">
          <PreFetchLink prefetch={false} href={"/"} className="nav-item-lg py-1" data-nav-item="home" data-under="">
            Home
          </PreFetchLink>
        </div>
      </div>

      <div className="relative flex-2 min-w-0 lg:flex-1 lg:min-w-auto">
        <NavAuthClient />
      </div>
    </NavShell>
  );
};

export default Navbar2;
