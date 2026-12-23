import type { PillComponentMap } from "@/types/props/content";
import AboutUs from "@/Components/AboutUs/DynamicPill/AboutUs/AboutUs";
import AboutStores from "@/Components/AboutUs/DynamicPill/AboutStores/AboutStores";
import MarketPresence from "@/Components/AboutUs/DynamicPill/MarketPresence/MarketPresence";
import OurFeatures from "@/Components/AboutUs/DynamicPill/OurFeatures/OurFeatures";

export const PILL_COMPONENTS: PillComponentMap = {
  "About Us": AboutUs,
  // "About Brands": AboutBrands,
  "About Stores": AboutStores,
  "Market Presence": MarketPresence,
  "Our Features": OurFeatures,
};
