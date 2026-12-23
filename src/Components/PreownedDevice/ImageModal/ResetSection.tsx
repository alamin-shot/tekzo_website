import { ZoomOut, ZoomIn, RotateCcw, X } from "lucide-react";
import type { useImageModal } from "@/Components/PreownedDevice/ImageModal/hooks/useImageModal";

interface ResetSectionProps {
  imageModal: ReturnType<typeof useImageModal>;
  onClose: () => void;
}

export default function ResetSection({ imageModal, onClose }: ResetSectionProps) {
  const {
    handleZoomOut, zoom, handleZoomIn, handleResetZoom, isSpacePressed,
  } = imageModal;

  return (
    <div className="flex items-center gap-2">
      {/* Zoom Controls */}
      <div className="flex items-center gap-1 bg-gray-800 rounded-lg p-1">
        <button
          onClick={(e) => {
            e.stopPropagation();
            handleZoomOut();
          }}
          className="p-2 hover:bg-gray-700 rounded transition-colors text-white"
          title="Zoom Out (- key)"
        >
          <ZoomOut size={18} />
        </button>
        <span className="text-white text-xs px-2 min-w-[40px] text-center">
          {Math.round(zoom * 100)}%
        </span>
        <button
          onClick={(e) => {
            e.stopPropagation();
            handleZoomIn();
          }}
          className="p-2 hover:bg-gray-700 rounded transition-colors text-white"
          title="Zoom In (+ key)"
        >
          <ZoomIn size={18} />
        </button>
      </div>

      {/* Reset Zoom */}
      {zoom !== 1 && (
        <button
          onClick={(e) => {
            e.stopPropagation();
            handleResetZoom();
          }}
          className="px-3 py-2 bg-gray-800 hover:bg-gray-700 text-white text-xs rounded transition-colors flex items-center gap-1"
          title="Reset Zoom (0 key)"
        >
          <RotateCcw size={14} />
          Reset
        </button>
      )}

      {/* Space Drag Indicator */}
      {zoom > 1 && (
        <div
          className={`px-3 py-2 rounded text-xs font-medium transition-colors ${
                    isSpacePressed
                      ? "bg-secondary text-white"
                      : "bg-gray-800 text-gray-400"
                  }`}
        >
          {isSpacePressed ? "🖱️ Dragging" : "Hold Space + Drag"}
        </div>
      )}

      {/* Close Button */}
      <button
        onClick={(e) => {
          e.stopPropagation();
          onClose();
        }}
        className="p-2 hover:bg-gray-700 rounded transition-colors text-white"
        title="Close (Esc)"
      >
        <X size={24} />
      </button>
    </div>
  );
}
