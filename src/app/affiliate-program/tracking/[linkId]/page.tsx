import type { Metadata } from "next";
import LinkAnalytics from "@/Components/Affiliate/Detail/LinkAnalytics";
import type { ParamsOnlyProps } from "@/types/route";

export const metadata: Metadata = {
  title: "Tracking Link Analytics - Tekzo Affiliate Programme",
};

export default async function Page({ params }: ParamsOnlyProps) {
  const { linkId } = await params;
  return <LinkAnalytics linkId={decodeURIComponent(linkId)} />;
}
