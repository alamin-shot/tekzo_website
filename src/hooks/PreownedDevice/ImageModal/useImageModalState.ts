import { useState, useRef } from "react";
import { useIsClient } from "@/hooks/useIsClient";

interface UseImageModalStateParams {
  initialIndex: number;
  isOpen: boolean;
}

export function useImageModalState({ initialIndex, isOpen }: UseImageModalStateParams) {
  const [currentIndex, setCurrentIndex] = useState(initialIndex);
  const [zoom, setZoom] = useState(1);
  const mounted = useIsClient();
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [isDragging, setIsDragging] = useState(false);
  const [dragStart, setDragStart] = useState({ x: 0, y: 0 });
  const [isSpacePressed, setIsSpacePressed] = useState(false);
  const imageContainerRef = useRef<HTMLDivElement>(null);
  const touchStartRef = useRef({ x: 0, y: 0, distance: 0 });

  // Start from the requested image, un-zoomed, each time the modal opens
  // (adjusting state during render instead of in an effect).
  const [lastOpen, setLastOpen] = useState({ isOpen, initialIndex });

  return {
    lastOpen, setLastOpen, setCurrentIndex, setZoom, setPosition, setIsSpacePressed,
    imageContainerRef, isSpacePressed, zoom, setIsDragging, setDragStart, position,
    isDragging, dragStart, touchStartRef, mounted, currentIndex,
  };
}
