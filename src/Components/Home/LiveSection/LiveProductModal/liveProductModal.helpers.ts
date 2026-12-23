import { useState, useEffect } from "react";

// Returns true if the URL is a playable video file
export function isVideoUrl(url: unknown) {
  if (!url) return false;
  return /\.(mp4|webm|ogg|mov|m3u8)(\?|$)/i.test(String(url));
}

// ─── useIsMobile ──────────────────────────────────────────────────────────────
export function useIsMobile(breakpoint = 1024) {
  const [isMobile, setIsMobile] = useState(false);
  useEffect(() => {
    const check = () => setIsMobile(window.innerWidth < breakpoint);
    check();
    window.addEventListener("resize", check);
    return () => window.removeEventListener("resize", check);
  }, [breakpoint]);
  return isMobile;
}
