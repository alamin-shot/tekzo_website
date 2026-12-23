"use client";

import dynamic from "next/dynamic";
import type { HomeSectionProps } from "@/types/props/home";
import { useLiveSectionClient } from "@/Components/Home/LiveSection/LiveSectionClient/hooks/useLiveSectionClient";

// Reels are autoplaying <video> tags plus a framer-motion modal (LiveProductModal).
// ssr:false alone only skips server rendering — it still fetches/mounts (and starts
// playing videos) immediately on load, so this needs an IntersectionObserver gate
// too, deferring the whole grid until the user actually scrolls near this section.
const LiveProducts = dynamic(() => import("./LiveProducts"), { ssr: false });

export default function LiveSectionClient({ reels }: HomeSectionProps) {
  const { containerRef, show } = useLiveSectionClient();

  return <div ref={containerRef}>{show && <LiveProducts reels={reels} />}</div>;
}
