import AffiliateMobileDrawerItem from "@/Components/Affiliate/AffiliateMobileDrawer/AffiliateMobileDrawerItem";
import Link from "next/link";
import { Home, LogOut, type LucideProps } from "lucide-react";
import React from "react";
import type { useAffiliateMobileDrawer } from "@/Components/Affiliate/AffiliateMobileDrawer/hooks/useAffiliateMobileDrawer";

type DrawerNavigationProps = Pick<
  ReturnType<typeof useAffiliateMobileDrawer>,
  | "isLight" | "isAuthenticated" | "logout" | "navigateTo"
> & {
  navSections: { group: string; items: ({ name: string; href: string; icon: React.ForwardRefExoticComponent<Omit<LucideProps, "ref"> & React.RefAttributes<SVGSVGElement>>; gradient: string; shadow: string; badge?: undefined; } | { name: string; href: string; icon: React.ForwardRefExoticComponent<Omit<LucideProps, "ref"> & React.RefAttributes<SVGSVGElement>>; badge: number; gradient: string; shadow: string; })[]; }[];
  cleanPath: string;
  handleNav: (href: string) => void;
  onClose: () => void;
};

export default function DrawerNavigation({
  navSections,
  isLight,
  cleanPath,
  handleNav,
  onClose,
  isAuthenticated,
  logout,
  navigateTo,
}: DrawerNavigationProps) {
  return (
    <div className="flex-1 overflow-y-auto p-4 space-y-4 no-scrollbar [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden pb-12">
      {navSections.map((section, idx) => (
        <AffiliateMobileDrawerItem
          key={idx}
          isLight={isLight}
          section={section}
          cleanPath={cleanPath}
          handleNav={handleNav}
        />
      ))}

      {/* Sign Out / Guest Action & Switch to Website Home */}
      <div className="pt-2 space-y-2">
        <Link
          href="/"
          onClick={onClose}
          className={`w-full flex items-center justify-center gap-2 p-3 rounded-2xl border text-xs font-bold transition cursor-pointer ${
                isLight
                  ? "bg-slate-100 hover:bg-slate-200 border-slate-200 text-slate-800"
                  : "bg-dash-pill-bg hover:bg-dash-pill-bg-hover border-dash-border/60 text-dash-text-primary"
              }`}
        >
          <Home className={`w-4 h-4 ${isLight ? "text-sky-600" : "text-sky-400"}`} />
          <span>Switch to Website Home</span>
        </Link>

        <button
          type="button"
          onClick={() => {
            onClose();
            if (isAuthenticated) {
              logout();
              navigateTo("/affiliate-program/login");
            } else {
              navigateTo("/affiliate-program");
            }
          }}
          className={`w-full flex items-center justify-center gap-2 p-3 rounded-2xl border text-xs font-bold transition cursor-pointer ${
                isLight
                  ? "bg-rose-50 border-rose-200 text-rose-700 hover:bg-rose-100"
                  : "bg-rose-500/15 border-rose-500/30 text-rose-400 hover:bg-rose-500/20"
              }`}
        >
          <LogOut className="w-4 h-4" />
          <span>{isAuthenticated ? "Sign Out (Guest View)" : "Sign In (Demo Affiliate)"}</span>
        </button>
      </div>
    </div>
  );
}
