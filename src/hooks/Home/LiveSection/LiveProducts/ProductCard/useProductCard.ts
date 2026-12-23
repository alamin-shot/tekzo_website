import { useRef, useEffect } from "react";
import type { ReelCardItem } from "@/types/props/home";

interface UseProductCardParams {
  product: ReelCardItem;
}

export function useProductCard({ product }: UseProductCardParams) {
  const videoRef = useRef<HTMLVideoElement>(null);

  // Only decode/play a reel while it's on screen. iOS WebKit kills the tab
  // (Chrome: "Can't open this page") when several videos keep decoding at
  // once, e.g. while the keyboard opens for the search modal.
  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !document.hidden) {
          video.play().catch(() => {});
        } else {
          video.pause();
        }
      },
      { threshold: 0.25 },
    );
    observer.observe(video);
    return () => {
      observer.disconnect();
      video.pause();
    };
  }, [product.videoLink]);

  return { videoRef };
}
