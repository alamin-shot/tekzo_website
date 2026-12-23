import type { Metadata } from "next";
import { notFound } from "next/navigation";
import AffiliateLayoutClient from "@/Components/Affiliate/AffiliateLayoutClient";
import { DashboardThemeProvider } from "@/context/DashboardThemeContext";
import { AFFILIATE_ENABLED } from "@/config/features";
import { switzer } from "@/lib/fonts";
import type { ChildrenProps } from "@/types/props/dashboard";
import "../dashboard/dashboard-tailwind.css";
import "../dashboard/dashboard.css";
import "./affiliate.css";

/**
 * Tekzo Affiliate Programme portal. A private, signed-in area: never indexed,
 * kept out of the sitemaps, and a 404 while AFFILIATE_ENABLED is off. It reuses the customer dashboard's
 * theme store and design tokens; its code only loads on these routes.
 */
export const metadata: Metadata = {
  title: "Affiliate Programme Dashboard - Partner & Earn with Tekzo",
  description:
    "Official Tekzo Affiliate Programme portal. Track referred orders, commission earnings, marketing coupons, and payout disbursements.",
  robots: { index: false, follow: false, nocache: true, googleBot: { index: false, follow: false } },
};

export default function AffiliateLayout({ children }: ChildrenProps) {
  if (!AFFILIATE_ENABLED) notFound();

  return (
    <div className={`${switzer.className} font-sans min-h-screen w-full bg-transparent antialiased no-scrollbar`}>
      <DashboardThemeProvider>
        <AffiliateLayoutClient>{children}</AffiliateLayoutClient>
      </DashboardThemeProvider>
    </div>
  );
}
