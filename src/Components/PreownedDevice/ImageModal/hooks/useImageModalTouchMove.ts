import type { TouchEvent as ReactTouchEvent } from "react";
import type { useImageModalState } from "@/Components/PreownedDevice/ImageModal/hooks/useImageModalState";

interface UseImageModalTouchMoveParams {
  imageModalState: ReturnType<typeof useImageModalState>;
}

export function useImageModalTouchMove({ imageModalState }: UseImageModalTouchMoveParams) {
  const {
    touchStartRef, zoom, setIsDragging, setDragStart, position, setZoom, isDragging,
    dragStart, imageContainerRef, setPosition,
  } = imageModalState;

  // Touch handlers for pinch zoom and drag
  const handleTouchStart = (e: ReactTouchEvent<HTMLDivElement>) => {
    if (e.touches.length === 2) {
      const touch1 = e.touches[0];
      const touch2 = e.touches[1];
      const distance = Math.hypot(
        touch2.clientX - touch1.clientX,
        touch2.clientY - touch1.clientY,
      );
      touchStartRef.current = {
        x: (touch1.clientX + touch2.clientX) / 2,
        y: (touch1.clientY + touch2.clientY) / 2,
        distance,
      };
    } else if (e.touches.length === 1 && zoom > 1) {
      setIsDragging(true);
      setDragStart({
        x: e.touches[0].clientX - position.x,
        y: e.touches[0].clientY - position.y,
      });
    }
  };

  const handleTouchMove = (e: ReactTouchEvent<HTMLDivElement>) => {
    if (e.touches.length === 2) {
      // Pinch zoom
      const touch1 = e.touches[0];
      const touch2 = e.touches[1];
      const distance = Math.hypot(
        touch2.clientX - touch1.clientX,
        touch2.clientY - touch1.clientY,
      );

      const scale = distance / touchStartRef.current.distance;
      const newZoom = Math.max(1, Math.min(zoom * scale, 4));
      setZoom(newZoom);

      touchStartRef.current.distance = distance;
    } else if (e.touches.length === 1 && isDragging && zoom > 1) {
      // Single touch drag
      const newX = e.touches[0].clientX - dragStart.x;
      const newY = e.touches[0].clientY - dragStart.y;

      const maxX =
        (imageContainerRef.current?.offsetWidth || 0) * (zoom - 1) * 0.5;
      const maxY =
        (imageContainerRef.current?.offsetHeight || 0) * (zoom - 1) * 0.5;

      setPosition({
        x: Math.max(-maxX, Math.min(maxX, newX)),
        y: Math.max(-maxY, Math.min(maxY, newY)),
      });
    }
  };

  const handleTouchEnd = () => {
    setIsDragging(false);
  };

  return { handleTouchStart, handleTouchMove, handleTouchEnd };
}
