"use client";
import type { AffiliateOnCloseProps } from "@/types/props/affiliate";

import { useAffiliateSidebar } from "@/Components/Affiliate/AffiliateSidebar/hooks/useAffiliateSidebar";
import TekzoPartnerHubSection from "@/Components/Affiliate/AffiliateSidebar/TekzoPartnerHubSection";
import DangerZoneAccessSection from "@/Components/Affiliate/AffiliateSidebar/DangerZoneAccessSection";
import AffiliateSidebarPanel from "@/Components/Affiliate/AffiliateSidebar/AffiliateSidebarPanel";
import ScrollableSidebarBody from "@/Components/Affiliate/AffiliateSidebar/ScrollableSidebarBody";

export default function AffiliateSidebar({ onClose }: AffiliateOnCloseProps) {
  const affiliateSidebar = useAffiliateSidebar({ onClose });
  const {
    isLight, isSidebarCollapsed, toggleSidebar, navigateTo, showDangerModal,
    setShowDangerModal, unlockDangerZone,
  } = affiliateSidebar;

  return (
    <div className={`w-full h-full flex flex-col text-left select-none overflow-hidden transition-all duration-300 ${isLight ? "bg-white text-slate-900" : "bg-[#0c1424] text-white"}`}>
      {/* 1. BRAND HEADER & LAYOUT TOGGLE (Exact same 60px height as top navbar) */}
      <TekzoPartnerHubSection
        isLight={isLight}
        isSidebarCollapsed={isSidebarCollapsed}
        toggleSidebar={toggleSidebar}
      />

      {/* SCROLLABLE SIDEBAR BODY */}
      <ScrollableSidebarBody affiliateSidebar={affiliateSidebar} />

      {/* 3. FOOTER: PROFILE & SIGN OUT BUTTON (Matches top title Tekzo Partner Hub styling) */}
      <AffiliateSidebarPanel affiliateSidebar={affiliateSidebar} onClose={onClose} />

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
