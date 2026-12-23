import type { AffiliateLayoutClientProps } from "@/types/props/affiliate";
import AffiliateAuth from "@/Components/Affiliate/AffiliateAuth";
import AffiliateToast from "@/Components/Affiliate/AffiliateToast";
import AffiliateSidebar from "@/Components/Affiliate/AffiliateSidebar";
import AffiliateTopNavbar from "@/Components/Affiliate/AffiliateTopNavbar";
import AffiliateBottomNav from "@/Components/Affiliate/AffiliateBottomNav";
import AffiliateMobileDrawer from "@/Components/Affiliate/AffiliateMobileDrawer";
import { useAffiliateLayoutShell } from "@/Components/Affiliate/AffiliateLayoutClient/AffiliateLayoutShell/hooks/useAffiliateLayoutShell";
import MinimalMobileHeader from "@/Components/Affiliate/AffiliateLayoutClient/AffiliateLayoutShell/MinimalMobileHeader";

export function AffiliateLayoutShell({ children }: AffiliateLayoutClientProps) {
  const affiliateLayoutShell = useAffiliateLayoutShell();
  const {
    isLoginPage, theme, isLight, isSidebarCollapsed, setMobileDrawerOpen, mobileDrawerOpen,
  } = affiliateLayoutShell;

  // If on login route or unauthenticated, render standalone login view
  if (isLoginPage) {
    return (
      <div className={`dashboard-root ${theme} min-h-screen w-full bg-dash-bg text-dash-text-primary no-scrollbar`}>
        <AffiliateAuth />
        <AffiliateToast />
      </div>
    );
  }

  return (
    <div
      className={`dashboard-root ${theme} min-h-screen w-full flex bg-dash-bg text-dash-text-primary relative selection:bg-sky-500/30 selection:text-sky-200 no-scrollbar`}
      style={{
        background: "var(--dash-bg-gradient)",
        backgroundAttachment: "fixed",
      }}
    >
      {/* 1. DEDICATED DESKTOP SIDEBAR (LG & ABOVE) - 100% Fixed/Sticky to Viewport */}
      <aside
        className={`hidden lg:flex flex-col fixed top-0 left-0 bottom-0 h-screen border-r z-40 no-scrollbar overflow-hidden transition-all duration-300 ease-in-out ${
          isLight ? "bg-white border-slate-200" : "bg-[#0c1424] border-white/10"
        } ${
          isSidebarCollapsed ? "w-[72px]" : "lg:w-[270px] xl:w-[285px]"
        }`}
      >
        <AffiliateSidebar onClose={() => setMobileDrawerOpen(false)} />
      </aside>

      {/* 2. MAIN VIEWPORT (TOP NAVBAR + TABS) */}
      <div className={`flex flex-col flex-1 min-w-0 transition-all duration-300 ease-in-out ${isSidebarCollapsed ? "lg:pl-[72px]" : "lg:pl-[270px] xl:pl-[285px]"}`}>
        {/* Dedicated Desktop Top Navbar (lg+) - 100% Fixed/Sticky to Viewport */}
        <div className={`hidden lg:block fixed top-0 right-0 z-30 transition-all duration-300 ease-in-out ${
          isLight ? "bg-white border-b border-slate-200" : "bg-[#0c1424] border-b border-white/10"
        } ${isSidebarCollapsed ? "left-[72px]" : "left-[270px] xl:left-[285px]"}`}>
          <AffiliateTopNavbar />
        </div>

        {/* Minimal Mobile Header (< lg) - 100% Fixed/Sticky to Viewport */}
        <MinimalMobileHeader affiliateLayoutShell={affiliateLayoutShell} />

        {/* 100% Fixed Topnav Spacer: Preserves natural flow and prevents content clipping */}
        <div className="h-14 lg:h-[60px] shrink-0 w-full" aria-hidden="true" />

        {/* TAB VIEWPORT: Fast 0ms Client-Side Cached Tabs or Nested Page Route */}
        <main className="flex-1 min-w-0 p-4 sm:p-6 lg:p-8 max-w-[1520px] mx-auto w-full pb-24 lg:pb-12 no-scrollbar">
          <div className="aff-page block">{children}</div>
        </main>
      </div>

      {/* 3. MOBILE BOTTOM NAVIGATION BAR (EXACTLY 5 ITEMS) - Pure Solid Background */}
      <AffiliateBottomNav onOpenMenu={() => setMobileDrawerOpen(true)} />

      {/* 4. MOBILE DRAWER SHEET (OPENED VIA CENTRAL 'MENU' BUTTON) */}
      <AffiliateMobileDrawer isOpen={mobileDrawerOpen} onClose={() => setMobileDrawerOpen(false)} />

      {/* 5. TOAST NOTIFICATIONS */}
      <AffiliateToast />
    </div>
  );
}
