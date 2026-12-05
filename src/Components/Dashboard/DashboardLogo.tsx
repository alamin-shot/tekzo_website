import Image from "next/image";
import type { DashboardLogoProps } from "@/types/props/dashboard";

/**
 * TEKZO wordmark for the dashboard sidebar, mobile header and drawer.
 * Bundled in public/ (trimmed copy of the company_logo from /settings) so the
 * dashboard chrome doesn't depend on the settings API or the media host.
 * Brightened in dark mode so the teal letters stay readable on navy.
 */
export default function DashboardLogo({ className = "h-5" }: DashboardLogoProps) {
  return (
    <Image
      src="/tekzo-logo.webp"
      alt="TEKZO"
      width={638}
      height={146}
      priority
      className={`w-auto shrink-0 dark:brightness-[1.35] ${className}`}
    />
  );
}
