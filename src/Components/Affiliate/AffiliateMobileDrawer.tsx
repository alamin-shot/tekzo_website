"use client";
import type { AffiliateDrawerProps } from "@/types/props/affiliate";

import { useAffiliateMobileDrawer } from "@/Components/Affiliate/AffiliateMobileDrawer/hooks/useAffiliateMobileDrawer";
import DangerZoneAccessSection from "@/Components/Affiliate/AffiliateMobileDrawer/DangerZoneAccessSection";
import DrawerSheet from "@/Components/Affiliate/AffiliateMobileDrawer/DrawerSheet";
import { buildNavSections } from "@/Components/Affiliate/AffiliateMobileDrawer/navSections";

export default function AffiliateMobileDrawer({ isOpen, onClose }: AffiliateDrawerProps) {
  const affiliateMobileDrawer = useAffiliateMobileDrawer();
  const {
    activeRoute, setShowDangerModal, navigateTo, derivedStats, coupons, promotedProducts,
    isLight, showDangerModal, unlockDangerZone,
  } = affiliateMobileDrawer;


  if (!isOpen) return null;

  const cleanPath = activeRoute?.split("?")[0]?.replace(/\/$/, "") || "/affiliate-program";

  const handleNav = (href: string) => {
    if (href === "/affiliate-program/danger-zone") {
      // If already in the danger zone, no need to give popup
      if (cleanPath === "/affiliate-program/danger-zone") {
        onClose();
        return;
      }
      setShowDangerModal(true);
      return;
    }
    navigateTo(href);
    onClose();
  };

  const navSections = buildNavSections({ derivedStats, coupons, promotedProducts });

  return (
    <div className="fixed inset-0 z-50 lg:hidden flex flex-col animate-in fade-in duration-200">
      {/* 1. Backdrop */}
      <div
        className={`fixed inset-0 backdrop-blur-sm transition-opacity ${
          isLight ? "bg-slate-900/40" : "bg-black/60"
        }`}
        onClick={onClose}
      />

      {/* 2. Slide-up Sheet / Drawer */}
      <DrawerSheet
        affiliateMobileDrawer={affiliateMobileDrawer}
        onClose={onClose}
        navSections={navSections}
        cleanPath={cleanPath}
        handleNav={handleNav}
      />

      {/* ─── Danger Zone Access Confirmation Modal ─── */}
      {showDangerModal && (
        <DangerZoneAccessSection
          isLight={isLight}
          setShowDangerModal={setShowDangerModal}
          unlockDangerZone={unlockDangerZone}
          navigateTo={navigateTo}
          onClose={onClose}
        />
      )}
    </div>
  );
}
