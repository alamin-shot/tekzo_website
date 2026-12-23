import type { NavImageItem, NavIconItem } from "@/types/nav";
import {
  Smartphone,
  RefreshCw,
  DollarSign,
  ShoppingCart,
  BookOpen,
  HeartPulse,
} from "lucide-react";

export const companyProfile: NavImageItem[] = [
  { name: "About Us", image: "/logo/about-us-logo.svg", link: "/about-us" },
  {
    name: "Contact Us",
    image: "/logo/contact-logo.svg",
    link: "/contact-us",
  },
];

export const partners: NavImageItem[] = [
  {
    name: "B2B",
    image: "/icons/partners/b2b-base.svg",
    link: "/partners/b2b-register",
  },
  {
    name: "Dealership",
    image: "/icons/partners/dealer-base.svg",
    link: "/partners/become-a-dealer",
  },
  {
    name: "Retailer",
    image: "/icons/partners/retailer-base.svg",
    link: "/partners/retailer",
  },
  {
    name: "Franchise",
    image: "/icons/partners/franchise-base.svg",
    link: "/partners/franchise",
  },
  {
    name: "Corporate Order",
    image: "/icons/partners/retailer-base.svg",
    link: "/partners/corporate",
  },
];

export const usedDeviceOptions: NavIconItem[] = [
  { name: "Used Devices", icon: Smartphone, link: "/used-device" },
  {
    name: "Refurbished",
    icon: RefreshCw,
    link: "/refurbished",
  },
  { name: "Sell Your Device", icon: DollarSign, link: "/sell-your-device" },
  {
    name: "Marketplace",
    icon: ShoppingCart,
    link: "/marketplace",
  },
];

export const discoveryOptions: NavIconItem[] = [
  { name: "About Us", icon: Smartphone, link: "/about-us" },
  { name: "Contact Us", icon: ShoppingCart, link: "/contact-us" },
  { name: "Blog", icon: BookOpen, link: "/blog" },
  { name: "Tekzo Care", icon: HeartPulse, link: "/tekzo-care" },
];
