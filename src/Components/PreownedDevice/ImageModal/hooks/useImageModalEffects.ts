import { useEffect, type MouseEvent as ReactMouseEvent } from "react";
import type { useImageModalState } from "@/Components/PreownedDevice/ImageModal/hooks/useImageModalState";

interface UseImageModalEffectsParams {
  imageModalState: ReturnType<typeof useImageModalState>;
  isOpen: boolean;
}

export function useImageModalEffects({ imageModalState, isOpen }: UseImageModalEffectsParams) {
  const {
    setZoom, imageContainerRef, isSpacePressed, zoom, setIsDragging,
    setDragStart, position, isDragging, dragStart, setPosition,
  } = imageModalState;

  // Handle Ctrl+Wheel zoom
  useEffect(() => {
    if (!isOpen) return;

    const handleWheel = (e: WheelEvent) => {
      if (!e.ctrlKey) return;
      e.preventDefault();

      const delta = e.deltaY > 0 ? -0.5 : 0.5;
      setZoom((prev) => Math.max(1, Math.min(prev + delta, 4)));
    };

    const container = imageContainerRef.current;
    if (container) {
      container.addEventListener("wheel", handleWheel, { passive: false });
      return () => container.removeEventListener("wheel", handleWheel);
    }
  }, [imageContainerRef, isOpen, setZoom]);

  // Mouse drag handlers - only work when space is pressed
  const handleMouseDown = (e: ReactMouseEvent<HTMLDivElement>) => {
    if (!isSpacePressed || zoom <= 1) return;
    setIsDragging(true);
    setDragStart({ x: e.clientX - position.x, y: e.clientY - position.y });
  };

  const handleMouseMove = (e: ReactMouseEvent<HTMLDivElement>) => {
    if (!isDragging || !isSpacePressed || zoom <= 1) return;

    const newX = e.clientX - dragStart.x;
    const newY = e.clientY - dragStart.y;

    // Limit drag boundaries
    const maxX =
      (imageContainerRef.current?.offsetWidth || 0) * (zoom - 1) * 0.5;
    const maxY =
      (imageContainerRef.current?.offsetHeight || 0) * (zoom - 1) * 0.5;

    setPosition({
      x: Math.max(-maxX, Math.min(maxX, newX)),
      y: Math.max(-maxY, Math.min(maxY, newY)),
    });
  };

  const handleMouseUp = () => {
    setIsDragging(false);
  };

  return { handleMouseDown, handleMouseMove, handleMouseUp };
}
