import type { ReactNode } from "react";

interface ModalContainerProps {
  maxWidth: string;
  gradientFrom: string;
  gradientTo: string;
  icon: string | undefined;
  title: ReactNode;
  onClose: () => void;
  children: ReactNode;
}

export default function ModalContainer({
  maxWidth,
  gradientFrom,
  gradientTo,
  icon,
  title,
  onClose,
  children,
}: ModalContainerProps) {
  return (
    <div
      className={`
          relative w-full ${maxWidth} bg-white 
          lg:rounded-2xl rounded-t-3xl
          max-h-[85vh] lg:max-h-[80vh] overflow-hidden
          shadow-2xl
        `}
      style={{
        animation:
          typeof window !== "undefined" && window.innerWidth >= 1024
            ? "fadeUp 0.3s ease"
            : "slideUp 0.3s ease",
      }}
    >
      {/* Modal Header */}
      <div
        className={`sticky top-0 bg-gradient-to-r from-${gradientFrom} to-${gradientTo} px-6 py-4  flex items-center justify-between`}
      >
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-white/20 rounded-lg flex items-center justify-center backdrop-blur">
            <svg
              className="w-5 h-5 text-white"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d={icon}
              />
            </svg>
          </div>
          <h3 className="text-lg font-bold text-white">{title}</h3>
        </div>

        {/* Close Button */}
        <button
          onClick={onClose}
          className="w-8 h-8 rounded-lg bg-white/20 backdrop-blur hover:bg-white/30 flex items-center justify-center transition-colors"
        >
          <svg
            className="w-5 h-5 text-white"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M6 18L18 6M6 6l12 12"
            />
          </svg>
        </button>
      </div>

      {/* Modal Body */}
      <div className="overflow-y-auto max-h-[calc(85vh-80px)] lg:max-h-[calc(80vh-80px)] p-6">
        {children}
      </div>
    </div>
  );
}
