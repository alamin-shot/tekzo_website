import { useEffect, useEffectEvent } from "react";
import { lockScroll, unlockScroll } from "@/utils/scrollLock";
import { countOf } from "@/Components/PreownedDevice/ImageModal/imageModal.helpers";
import type { useImageModalState } from "@/Components/PreownedDevice/ImageModal/hooks/useImageModalState";

interface UseImageModalOnKeyDownParams {
  imageModalState: ReturnType<typeof useImageModalState>;
  isOpen: boolean;
  initialIndex: number;
  images: unknown;
  onClose: () => void;
}

export function useImageModalOnKeyDown({ imageModalState, isOpen, initialIndex, images, onClose }: UseImageModalOnKeyDownParams) {
  const { lastOpen, setLastOpen, setCurrentIndex, setZoom, setPosition, setIsSpacePressed } = imageModalState;

  if (lastOpen.isOpen !== isOpen || lastOpen.initialIndex !== initialIndex) {
    setLastOpen({ isOpen, initialIndex });
    if (isOpen) {
      setCurrentIndex(initialIndex);
      setZoom(1);
      setPosition({ x: 0, y: 0 });
    }
  }

  useEffect(() => {
    if (isOpen) {
      lockScroll();
    } else {
      unlockScroll();
    }

    return () => unlockScroll();
  }, [isOpen]);

  const handleNext = () => {
    setCurrentIndex((prev) => (prev + 1) % countOf(images));
    setZoom(1);
    setPosition({ x: 0, y: 0 });
  };

  const handlePrevious = () => {
    setCurrentIndex((prev) => (prev - 1 + countOf(images)) % countOf(images));
    setZoom(1);
    setPosition({ x: 0, y: 0 });
  };

  const handleZoomIn = () => {
    setZoom((prev) => Math.min(prev + 0.5, 4));
  };

  const handleZoomOut = () => {
    setZoom((prev) => Math.max(prev - 0.5, 1));
  };

  const handleResetZoom = () => {
    setZoom(1);
    setPosition({ x: 0, y: 0 });
  };

  // Always sees the latest props/handlers without re-subscribing.
  const onKeyDown = useEffectEvent((e: KeyboardEvent) => {
    if (e.key === "ArrowLeft") handlePrevious();
    if (e.key === "ArrowRight") handleNext();
    if (e.key === "Escape") onClose();
    if (e.key === "+") handleZoomIn();
    if (e.key === "-") handleZoomOut();
    if (e.key === "0") handleResetZoom();
    if (e.code === "Space") {
      e.preventDefault();
      setIsSpacePressed(true);
    }
  });

  // Handle keyboard navigation and space key
  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (e: KeyboardEvent) => onKeyDown(e);

    const handleKeyUp = (e: KeyboardEvent) => {
      if (e.code === "Space") {
        setIsSpacePressed(false);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    window.addEventListener("keyup", handleKeyUp);
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      window.removeEventListener("keyup", handleKeyUp);
    };
  }, [isOpen, setIsSpacePressed]);

  return { handleZoomOut, handleZoomIn, handleResetZoom, handlePrevious, handleNext };
}
