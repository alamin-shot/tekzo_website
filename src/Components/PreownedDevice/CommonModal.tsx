"use client";

import type { CommonModalProps } from "@/types/props/product";
import ModalContainerPanel from "@/Components/PreownedDevice/CommonModal/ModalContainerPanel";
import { useModalScrollLock } from "@/Components/PreownedDevice/hooks/useModalScrollLock";

/**
 * Common Modal Component
 * Reusable modal wrapper with customizable header colors and responsive behavior
 *
 * @param {boolean} isOpen - Controls modal visibility
 * @param {function} onClose - Callback function to close the modal
 * @param {string} title - Modal header title
 * @param {string} icon - SVG path data for the header icon
 * @param {string} gradientFrom - Tailwind gradient start color (e.g., 'blue-500')
 * @param {string} gradientTo - Tailwind gradient end color (e.g., 'blue-600')
 * @param {string} borderColor - Tailwind border color (e.g., 'blue-400')
 * @param {ReactNode} children - Modal body content
 * @param {string} maxWidth - Modal max width class (default: 'lg:w-[600px]')
 */
export default function CommonModal({
  isOpen,
  onClose,
  title,
  icon,
  gradientFrom = "blue-500",
  gradientTo = "blue-600",
  borderColor = "blue-400",
  children,
  maxWidth = "lg:w-[600px]",
}: CommonModalProps) {
  useModalScrollLock({ isOpen });

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-[50000] flex items-end lg:items-center justify-center overflow-hidden"
      style={{ animation: "fadeIn 0.2s ease" }}
      onTouchMove={(e) => e.preventDefault()}
      onWheel={(e) => e.preventDefault()}
    >
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-black/60 backdrop-blur-sm"
        onClick={onClose}
        onTouchMove={(e) => e.preventDefault()}
        onWheel={(e) => e.preventDefault()}
      />

      {/* Modal Container */}
      <ModalContainerPanel
        maxWidth={maxWidth}
        gradientFrom={gradientFrom}
        gradientTo={gradientTo}
        icon={icon}
        title={title}
        onClose={onClose}>
        {children}
      </ModalContainerPanel>
    </div>
  );
}
