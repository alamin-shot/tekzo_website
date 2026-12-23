import { useImageModalState } from "@/Components/PreownedDevice/ImageModal/hooks/useImageModalState";
import { useImageModalOnKeyDown } from "@/Components/PreownedDevice/ImageModal/hooks/useImageModalOnKeyDown";
import { useImageModalEffects } from "@/Components/PreownedDevice/ImageModal/hooks/useImageModalEffects";
import { useImageModalTouchMove } from "@/Components/PreownedDevice/ImageModal/hooks/useImageModalTouchMove";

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
