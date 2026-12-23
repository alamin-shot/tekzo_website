import { useAffiliate } from "@/context/AffiliateContext";

export function useAffiliateBottomNav() {
  const { activeRoute, navigateTo, profile, derivedStats, theme } = useAffiliate();

  const isLight = theme === "light";
  const cleanPath = activeRoute?.split("?")[0]?.replace(/\/$/, "") || "/affiliate-program";

  const handleNav = (href: string) => {
    navigateTo(href);
  };

  const isOverview = cleanPath === "/affiliate-program";
  const isOrders = cleanPath === "/affiliate-program/orders";
  const isCommissions = cleanPath === "/affiliate-program/commissions";
  const isProfile = cleanPath === "/affiliate-program/profile";

  const avatarInitials = profile?.name
    ? profile.name
        .split(" ")
        .map((n) => n[0])
        .join("")
        .slice(0, 2)
    : "AP";

  return {
    isLight, handleNav, isOverview, isOrders, derivedStats, isCommissions, isProfile,
    avatarInitials,
  };
}
