import type { useImageModal } from "@/hooks/PreownedDevice/ImageModal/useImageModal";

export interface ImageContainerProps {
  imageModal: ReturnType<typeof useImageModal>;
  currentImage: unknown;
  images: unknown;
}
