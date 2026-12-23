import type { useImageModal } from "@/Components/PreownedDevice/ImageModal/hooks/useImageModal";

export interface ImageContainerProps {
  imageModal: ReturnType<typeof useImageModal>;
  currentImage: unknown;
  images: unknown;
}
