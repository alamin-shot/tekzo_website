import { fieldsOf } from "@/lib/json";
import { useRef, useState, useEffect } from "react";

interface UseModalParams {
  entry: unknown;
}

export function useModal({ entry }: UseModalParams) {
  // `news.x` throws for a null value, as before
  const news = fieldsOf(entry);
  const scrollRef = useRef<HTMLDivElement>(null);
  const [showScrollIndicator, setShowScrollIndicator] = useState(false);

  const checkScroll = () => {
    const el = scrollRef.current;
    if (el) {
      const isScrollable = el.scrollHeight > el.clientHeight;
      const isAtBottom = el.scrollHeight - el.scrollTop <= el.clientHeight + 20;
      setShowScrollIndicator(isScrollable && !isAtBottom);
    }
  };

  // Hooks must run on every render, so this sits above the early return below.
  useEffect(() => {
    const frame = requestAnimationFrame(checkScroll);
    const timeout = setTimeout(checkScroll, 500);
    window.addEventListener("resize", checkScroll);
    return () => {
      window.removeEventListener("resize", checkScroll);
      cancelAnimationFrame(frame);
      clearTimeout(timeout);
    };
  }, [entry]);

  return { news, scrollRef, checkScroll, showScrollIndicator };
}
