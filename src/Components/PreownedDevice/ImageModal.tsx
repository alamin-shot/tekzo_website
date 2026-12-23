"use client";

import { motion, AnimatePresence } from "framer-motion";
import type { ImageModalProps } from "@/types/props/product";
import { itemAt, lengthStrict } from "@/lib/json";
import { nodeOf } from "@/lib/render";
import {
  countOf
} from "@/Components/PreownedDevice/ImageModal/imageModal.helpers";
import { useImageModal } from "@/Components/PreownedDevice/ImageModal/hooks/useImageModal";
import ThumbnailStripList from "@/Components/PreownedDevice/ImageModal/ThumbnailStripList";
import ResetSection from "@/Components/PreownedDevice/ImageModal/ResetSection";
import ImageContainer from "@/Components/PreownedDevice/ImageModal/ImageContainer";

export default function ImageModal({
  isOpen,
  onClose,
  images,
  initialIndex = 0,
  setIsSidebarOpen,
  productTitle = "Product",
}: ImageModalProps) {
  const imageModal = useImageModal({ initialIndex, isOpen, images, onClose });
  const { mounted, currentIndex, setCurrentIndex, setZoom, setPosition } = imageModal;

  if (!mounted) return null;

  const currentImage = itemAt(images, currentIndex);

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-9999 bg-black/95 flex flex-col"
        >
          {/* Header */}
          <div
            className="flex items-center justify-between p-4 border-b border-gray-700"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="text-white text-sm font-medium">
              Image {currentIndex + 1} of {nodeOf(lengthStrict(images))}
            </div>

            {/* Product Title in Center */}
            <div className="hidden lg:block absolute left-1/2 -translate-x-1/2 text-white text-sm font-semibold truncate max-w-xs">
              {nodeOf(productTitle)}
            </div>

            <ResetSection imageModal={imageModal} onClose={onClose} />
          </div>

          {/* Image Container */}
          <ImageContainer
            imageModal={imageModal}
            currentImage={currentImage}
            images={images}
          />

          {/* Thumbnail Strip */}
          {countOf(images) > 1 && (
            <ThumbnailStripList
              images={images}
              setCurrentIndex={setCurrentIndex}
              setZoom={setZoom}
              setPosition={setPosition}
              setIsSidebarOpen={setIsSidebarOpen}
              currentIndex={currentIndex}
            />
          )}

          {/* Keyboard Hints */}
          <div
            className="bg-black/50 backdrop-blur-sm px-4 py-2 text-center text-gray-400 text-xs"
            onClick={(e) => e.stopPropagation()}
          >
            Arrow keys to navigate • Ctrl+Scroll to zoom • Space+Drag to move •
            +/- to zoom • 0 to reset • Esc to close
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
