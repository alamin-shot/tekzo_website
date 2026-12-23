import type { SidebarItemsDataProps } from "@/types/props/layout";
import type { NavIconItem } from "@/types/nav";
import { Smartphone, BookOpen, HeartPulse, InfoIcon, MailIcon, Store, BadgeDollarSign, Earth, RefreshCw } from "lucide-react";
import CategoriesList from "@/Components/Navbar/NavItemsData/SidebarItems/CategoriesList";
import BrandsList from "@/Components/Navbar/NavItemsData/SidebarItems/BrandsList";
import DiscoveryOptionsList from "@/Components/Navbar/NavItemsData/SidebarItems/DiscoveryOptionsList";
import MarketplaceOptionsList from "@/Components/Navbar/NavItemsData/SidebarItems/MarketplaceOptionsList";

const SidebarItems = ({ title, setIsSidebarOpen, categories, brands }: SidebarItemsDataProps) => {
  const marketplaceOptions: NavIconItem[] = [
    { name: "Used Devices", icon: Smartphone, link: "/used-device" },
    {
      name: "Sell Your Device",
      icon: BadgeDollarSign,
      link: "/sell-your-device",
    },
    {
      name: "Marketplace",
      icon: Store,
      link: "/marketplace",
    },
    {
      name: "Refurbished",
      icon: RefreshCw,
      link: "/refurbished",
    },
  ];

  const discoveryOptions: NavIconItem[] = [
    { name: "discovery", icon: Earth, link: "/discovery" },
    { name: "About Us", icon: InfoIcon, link: "/about-us" },
    {
      name: "Contact Us",
      icon: MailIcon,
      link: "/contact-us",
    },
    { name: "Blog", icon: BookOpen, link: "/blog" },
    { name: "Tekzo Care", icon: HeartPulse, link: "/tekzo-care" },
  ];

  return (
    <div className="-mb-5">
      {/* Categories */}
      {title === "categories" && (
        <CategoriesList categories={categories} setIsSidebarOpen={setIsSidebarOpen} />
      )}

      {/* Brands*/}
      {title === "brand" && (
        <BrandsList brands={brands} setIsSidebarOpen={setIsSidebarOpen} />
      )}

      {/* Marketplace Options */}
      {title === "marketplace" && (
        <MarketplaceOptionsList
          marketplaceOptions={marketplaceOptions}
          setIsSidebarOpen={setIsSidebarOpen}
        />
      )}

      {/* Discovery Options */}
      {title === "discovery" && (
        <DiscoveryOptionsList
          discoveryOptions={discoveryOptions}
          setIsSidebarOpen={setIsSidebarOpen}
        />
      )}
    </div>
  );
};

export default SidebarItems;
