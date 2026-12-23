"use client";

import { AffiliateProvider } from "@/context/AffiliateContext";
import type { AffiliateLayoutClientProps } from "@/types/props/affiliate";
import { AffiliateLayoutShell } from "@/Components/Affiliate/AffiliateLayoutClient/AffiliateLayoutShell";

export default function AffiliateLayoutClient({ children }: AffiliateLayoutClientProps) {
  return (
    <AffiliateProvider>
      <AffiliateLayoutShell>{children}</AffiliateLayoutShell>
    </AffiliateProvider>
  );
}
