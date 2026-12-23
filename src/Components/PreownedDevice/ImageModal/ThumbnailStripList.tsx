import { mapList } from "@/lib/json";
import { motion } from "framer-motion";
import Image from "next/image";
import { srcOf } from "@/Components/PreownedDevice/ImageModal/imageModal.helpers";
import type { useImageModal } from "@/Components/PreownedDevice/ImageModal/hooks/useImageModal";

type ThumbnailStripListProps = Pick<
  ReturnType<typeof useImageModal>,
  | "setCurrentIndex" | "setZoom" | "setPosition" | "currentIndex"
> & {
  images: unknown;
  setIsSidebarOpen: ((open: boolean) => void) | undefined;
};

export default function ThumbnailStripList({
  images,
  setCurrentIndex,
  setZoom,
  setPosition,
  setIsSidebarOpen,
  currentIndex,
}: ThumbnailStripListProps) {
  return (
    <div
      className="bg-black/50 backdrop-blur-sm p-4 border-t border-gray-700 overflow-x-auto"
      onClick={(e) => e.stopPropagation()}
    >
      <div className="flex justify-center gap-2">
        {mapList(images, (img, idx) => (
          <motion.button
            key={idx}
            onClick={(e) => {
              e.stopPropagation();
              setCurrentIndex(idx);
              setZoom(1);
              setPosition({ x: 0, y: 0 });
              // N20: throws when the caller passed no setter (used-device detail page), as before
              if (!setIsSidebarOpen) throw new TypeError("setIsSidebarOpen is not a function");
              setIsSidebarOpen(true);
            }}
            className={`relative shrink-0 w-16 h-16 rounded-lg overflow-hidden transition-all ${
                      idx === currentIndex
                        ? "ring-2 ring-white"
                        : "opacity-60 hover:opacity-100"
                    }`}
            whileHover={{ scale: 1.05 }}
          >
            <Image
              src={srcOf(img)}
              alt={`Thumbnail ${idx + 1}`}
              fill sizes="(max-width: 1023px) 100vw, 33vw"
              className="object-cover"
            />
          </motion.button>
        ))}
      </div>
    </div>
  );
}
