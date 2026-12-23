import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import type { useLinkAnalytics } from "@/Components/Affiliate/Detail/LinkAnalytics/hooks/useLinkAnalytics";
import type { AffiliateLink } from "@/types/affiliate";

type BackTrackingLinksSectionProps = Pick<ReturnType<typeof useLinkAnalytics>, "isLight"> & {
  link: AffiliateLink;
};

export default function BackTrackingLinksSection({ isLight, link }: BackTrackingLinksSectionProps) {
  return (
    <div className="flex items-center justify-between">
      <Link
        href="/affiliate-program/tracking"
        className={`inline-flex items-center gap-2 text-xs font-bold transition ${
            isLight ? "text-slate-600 hover:text-slate-900" : "text-dash-text-secondary hover:text-dash-text-primary"
          }`}
      >
        <ArrowLeft className={`w-4 h-4 ${isLight ? "text-sky-600" : "text-sky-400"}`} />
        <span>Back to Tracking Links & UTM Tools</span>
      </Link>

      <span className={`text-[11px] font-mono ${isLight ? "text-slate-400" : "text-dash-text-muted"}`}>
        Link ID: {link.id}
      </span>
    </div>
  );
}
