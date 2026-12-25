import SidebarFunction from "@/Components/Navbar/NavFunction/SidebarFunction";
import { RxDashboard } from "react-icons/rx";
import PreFetchLink from "@/Components/ReuseableComponent/CustomUIComponent/PreFetchLink";
import { BsShopWindow } from "react-icons/bs";
import NavHoverEffect from "@/Components/Navbar/NavFunction/NavHoverEffect";
import { MdKeyboardArrowUp } from "react-icons/md";

interface LeftSideMenuProps {
  categories: unknown;
  brands: unknown;
  companySetting: unknown;
  ecommerceType: string | undefined;
}

export default function LeftSideMenu({ categories, brands, companySetting, ecommerceType }: LeftSideMenuProps) {
  return (
    <div className="relative flex-2 min-w-0 lg:flex-1 lg:min-w-auto">
      <div className="w-full">
        {/* item for small screen */}
        <div className="grid grid-cols-2 justify-items-center lg:hidden">
          <SidebarFunction categories={categories} brands={brands} companySetting={companySetting}>
            <span className="nav-item">
              <RxDashboard className="nav-icon" />
              <p>Menu</p>
            </span>
          </SidebarFunction>
          <PreFetchLink prefetch={false} href={"/shop"} className="nav-item" data-nav-item="shop">
            <BsShopWindow className="nav-icon" />
            <p>Shop</p>
          </PreFetchLink>
        </div>
        {/* item for lg screen */}
        <div className="hidden lg:flex justify-evenly ">
          <NavHoverEffect title={"categories"} categories={categories}>
            <PreFetchLink
              prefetch={false}
              href={"/categories"}
              className="nav-item-lg py-1"
              data-nav-item="categories"
            >
              Categories <MdKeyboardArrowUp className="text-2xl" />
            </PreFetchLink>
          </NavHoverEffect>

          <NavHoverEffect title={"brand"} brands={brands}>
            <PreFetchLink
              prefetch={false}
              href={"/brands"}
              className="nav-item-lg py-1"
              data-nav-item="brands"
            >
              Brands
              <MdKeyboardArrowUp className="text-2xl" />
            </PreFetchLink>
          </NavHoverEffect>

          {ecommerceType && ecommerceType === "salamat" && (
            <NavHoverEffect title={"partners"}>
              <PreFetchLink
                prefetch={false}
                href={"/partners"}
                className="nav-item-lg py-1"
                data-nav-item="partners"
              >
                Partners <MdKeyboardArrowUp className="text-2xl" />
              </PreFetchLink>
            </NavHoverEffect>
          )}

          <PreFetchLink
            prefetch={false}
            href={"/shop"}
            className="nav-item-lg py-1"
            data-nav-item="shop"
          >
            Shop
          </PreFetchLink>
        </div>
      </div>
    </div>
  );
}
