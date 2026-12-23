import { motion } from "framer-motion";
import Image from "next/image";
import { srcOf } from "@/Components/PreownedDevice/ImageModal/imageModal.helpers";

interface ImageContainerPanelProps {
  currentIndex: number;
  zoom: number;
  position: { x: number; y: number; };
  currentImage: unknown;
}

export default function ImageContainerPanel({ currentIndex, zoom, position, currentImage }: ImageContainerPanelProps) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.2 }}
      className="relative w-full h-full flex items-center justify-center"
    >
      <motion.div
        animate={{
          scale: zoom,
          x: position.x,
          y: position.y,
        }}
        transition={{ type: "spring", stiffness: 300, damping: 30 }}
        className="relative w-full h-full flex items-center justify-center"
      >
        <Image
          src={srcOf(currentImage)}
          alt={`Image ${currentIndex + 1}`}
          fill sizes="100vw"
          className="object-contain select-none"
          priority
          fetchPriority="high"
          draggable={false}
        />
      </motion.div>
    </motion.div>
  );
}
