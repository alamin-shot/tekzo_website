"use client";

import dynamic from "next/dynamic";
import { REELS_LOADING_HEIGHT } from "@/data/Home/LiveSection/liveSection.data";
import { lengthOf } from "@/lib/json";
import type { HomeSectionProps } from "@/types/props/home";
import type { ChildrenOnlyProps } from "@/types/props/catalog";
import { useLiveSectionClient } from "@/hooks/Home/LiveSection/LiveSectionClient/useLiveSectionClient";

// Reels are autoplaying <video> tags plus a framer-motion modal (LiveProductModal).
// ssr:false alone only skips server rendering — it still fetches/mounts (and starts
// playing videos) immediately on load, so this needs an IntersectionObserver gate
// too, deferring the whole grid until the user actually scrolls near this section.
const LiveProducts = dynamic(() => import("./LiveProducts"), { ssr: false });

export default function LiveSectionClient({ reels, children }: HomeSectionProps & Partial<ChildrenOnlyProps>) {
  const { containerRef, show } = useLiveSectionClient();

  return <div ref={containerRef} className={Number(lengthOf(reels)) > 0 ? REELS_LOADING_HEIGHT : undefined}>{show ? <LiveProducts reels={reels} /> : children}</div>;
}
