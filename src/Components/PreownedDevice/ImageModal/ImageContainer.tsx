import {
  countOf
} from "@/helpers/PreownedDevice/ImageModal/imageModal.helpers";
import { ChevronLeft, ChevronRight } from "lucide-react";
import type { ImageContainerProps } from "@/types/components/PreownedDevice/ImageModal/ImageContainer/imageContainer.types";
import ImageContainerPanel from "@/Components/PreownedDevice/ImageModal/ImageContainer/ImageContainerPanel";

export default function ImageContainer({ imageModal, currentImage, images }: ImageContainerProps) {
  const {
    imageContainerRef, handleMouseDown, handleMouseMove, handleMouseUp, handleTouchStart,
    handleTouchMove, handleTouchEnd, isSpacePressed, zoom, isDragging, currentIndex,
    position, handlePrevious, handleNext,
  } = imageModal;

  return (
    <div
      ref={imageContainerRef}
      className="flex-1 flex items-center justify-center overflow-hidden relative bg-black"
      onClick={(e) => e.stopPropagation()}
      onMouseDown={handleMouseDown}
      onMouseMove={handleMouseMove}
      onMouseUp={handleMouseUp}
      onMouseLeave={handleMouseUp}
      onTouchStart={handleTouchStart}
      onTouchMove={handleTouchMove}
      onTouchEnd={handleTouchEnd}
      style={{
        cursor:
          isSpacePressed && zoom > 1
            ? isDragging
              ? "grabbing"
              : "grab"
            : "default",
      }}
    >
      <ImageContainerPanel
        key={currentIndex}
        currentIndex={currentIndex}
        zoom={zoom}
        position={position}
        currentImage={currentImage}
      />

      {/* Navigation Arrows */}
      {countOf(images) > 1 && (
        <>
          <button
            onClick={(e) => {
              e.stopPropagation();
              handlePrevious();
            }}
            className="absolute left-4 top-1/2 -translate-y-1/2 p-3 bg-white/10 hover:bg-white/20 rounded-full transition-colors text-white z-10"
            title="Previous (← key)"
          >
            <ChevronLeft size={28} />
          </button>

          <button
            onClick={(e) => {
              e.stopPropagation();
              handleNext();
            }}
            className="absolute right-4 top-1/2 -translate-y-1/2 p-3 bg-white/10 hover:bg-white/20 rounded-full transition-colors text-white z-10"
            title="Next (→ key)"
          >
            <ChevronRight size={28} />
          </button>
        </>
      )}
    </div>
  );
}
