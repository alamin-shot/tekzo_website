import { useEffect, useRef } from "react";

export function useAutoPlayVideo() {
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    // Ensures video plays even if the browser tries to block autoplay initially
    if (videoRef.current) {
      videoRef.current.play().catch((error) => {
        throw error;
      });
    }
  }, []);

  return videoRef;
}
