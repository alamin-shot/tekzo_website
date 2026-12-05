import Image from "next/image";
import type { DashboardLogoProps } from "@/types/props/dashboard";

/**
 * TEKZO wordmark for the dashboard sidebar, mobile header and drawer: the same
 * company_logo from /settings that the storefront navbar and footer show. When
 * settings are unavailable it falls back to the bundled copy in public/.
 * max-w-none keeps it from collapsing to 0px in a shrinking flex row (an img
 * with max-width:100% has no min-content width). Brightened in dark mode so
 * the teal letters stay readable on navy.
 */
export default function DashboardLogo({ src, className = "h-5" }: DashboardLogoProps) {
  return (
    <Image
      src={src || "/tekzo-logo.webp"}
      alt="TEKZO"
      width={640}
      height={147}
      priority
      className={`w-auto max-w-none shrink-0 dark:brightness-[1.35] ${className}`}
    />
  );
}
