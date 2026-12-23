import { useImageModalState } from "@/hooks/PreownedDevice/ImageModal/useImageModalState";
import { useImageModalOnKeyDown } from "@/hooks/PreownedDevice/ImageModal/useImageModalOnKeyDown";
import { useImageModalEffects } from "@/hooks/PreownedDevice/ImageModal/useImageModalEffects";
import { useImageModalTouchMove } from "@/hooks/PreownedDevice/ImageModal/useImageModalTouchMove";

interface UseImageModalParams {
  initialIndex: number;
  isOpen: boolean;
  images: unknown;
  onClose: () => void;
}

export function useImageModal({ initialIndex, isOpen, images, onClose }: UseImageModalParams) {
  const imageModalState = useImageModalState({ initialIndex, isOpen });
  const {
    setCurrentIndex, setZoom, setPosition, imageContainerRef, isSpacePressed, zoom,
    position, isDragging, mounted, currentIndex,
  } = imageModalState;
  const { handleZoomOut, handleZoomIn, handleResetZoom, handlePrevious, handleNext } = useImageModalOnKeyDown({ imageModalState, isOpen, initialIndex, images, onClose });

  const { handleMouseDown, handleMouseMove, handleMouseUp } = useImageModalEffects({ imageModalState, isOpen });

  const { handleTouchStart, handleTouchMove, handleTouchEnd } = useImageModalTouchMove({ imageModalState });

  return {
    mounted, currentIndex, handleZoomOut, zoom, handleZoomIn, handleResetZoom,
    isSpacePressed, imageContainerRef, handleMouseDown, handleMouseMove, handleMouseUp,
    handleTouchStart, handleTouchMove, handleTouchEnd, isDragging, position,
    handlePrevious, handleNext, setCurrentIndex, setZoom, setPosition,
  };
}
