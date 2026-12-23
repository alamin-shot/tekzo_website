import type { SidebarButtonItem } from "@/types/nav";

export const allItems: SidebarButtonItem[] = [
  {
    title: "categories",
    image: "/sidebar-icons/shop.png",
    isExpandable: true,
  },
  { title: "brand", image: "/sidebar-icons/brand.png", isExpandable: true },
  {
    title: "marketplace",
    image: "/sidebar-icons/used-device.png",
    isExpandable: true,
  },
  {
    title: "offers",
    image: "/sidebar-icons/offers.png",
    link: "/shop/offer",
  },
  { title: "compare", image: "/sidebar-icons/compare.png", link: "/compare" },
  {
    title: "wishlist",
    image: "/sidebar-icons/wishlist.png",
    link: "/dashboard/wishlist",
  },
  {
    title: "cart",
    image: "/sidebar-icons/shop.png",
    link: "/dashboard/my-bag",
  },
  // {
  //   title: "gift cards",
  //   image: "/sidebar-icons/wishlist.png",
  //   link: "/gift-cards",
  // },
  {
    title: "discovery",
    image: "/sidebar-icons/company-profile.png",
    isExpandable: true,
  },
];
