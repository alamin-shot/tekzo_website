import { useState, useCallback } from "react";
import { tabFromPath } from "@/helpers/Affiliate/routes";
import { AFFILIATE_BASE, TAB_TO_ROUTE } from "@/data/Affiliate/routes.data";
import type { AppRouterInstance } from "next/dist/shared/lib/app-router-context.shared-runtime";

interface UseAffiliateNavigationParams {
  pathname: string;
  router: AppRouterInstance;
}

export function useAffiliateNavigation({ pathname, router }: UseAffiliateNavigationParams) {
  const [isAuthenticated, setIsAuthenticated] = useState(true);
  const activeRoute = pathname || AFFILIATE_BASE;
  const activeTab = tabFromPath(activeRoute);

  const navigateTo = useCallback((href: string) => router.push(href), [router]);
  const setActiveTab = useCallback((tab: string) => router.push(TAB_TO_ROUTE[tab] ?? AFFILIATE_BASE), [router]);

  // Danger zone re-locks whenever the user leaves its route.
  const [dangerUnlockedFor, setDangerUnlockedFor] = useState<string | null>(null);
  const isDangerZoneUnlocked = dangerUnlockedFor === activeRoute;
  const unlockDangerZone = useCallback(() => setDangerUnlockedFor(activeRoute), [activeRoute]);
  const lockDangerZone = useCallback(() => setDangerUnlockedFor(null), []);

  return {
    setIsAuthenticated, isAuthenticated, activeRoute, navigateTo, activeTab, setActiveTab,
    isDangerZoneUnlocked, unlockDangerZone, lockDangerZone,
  };
}
