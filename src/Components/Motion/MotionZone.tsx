"use client";

import { useMotionInView } from "@/hooks/Motion/useMotionInView";

/** Put inside a decorated block: its animations then run only while the block is visible. */
export default function MotionZone() {
  return <span ref={useMotionInView()} hidden />;
}
