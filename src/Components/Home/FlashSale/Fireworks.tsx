"use client";

import { useFireworks } from "@/hooks/Home/FlashSale/useFireworks";

// Fireworks behind the flash-sale hero card: trails rise, flash, and send out
// rings of multicolour sparks. Drawn on one canvas by a worker; as 300 animated
// elements they kept a phone's processor busy and made taps wait (INP).
export default function Fireworks() {
  return <div ref={useFireworks()} aria-hidden className="pointer-events-none absolute inset-0 -z-10 overflow-hidden" />;
}
