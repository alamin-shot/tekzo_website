"use client";

import { createPortal } from "react-dom";
import { motion, AnimatePresence } from "framer-motion";
import type { LiveProductModalProps } from "@/types/props/home";
import { MobileTrack } from "@/Components/Home/LiveSection/LiveProductModal/MobileTrack";
import { useLiveProductModal } from "@/Components/Home/LiveSection/LiveProductModal/hooks/useLiveProductModal";
import LiveProductModalPanel from "@/Components/Home/LiveSection/LiveProductModal/LiveProductModalPanel";

// ─── Main Modal ───────────────────────────────────────────────────────────────
export default function LiveProductModal({
  isOpen,
  onClose,
  products,
  initialIndex = 0,
}: LiveProductModalProps) {
  const { mounted, isMobile, index, muted, navigate, setMuted } = useLiveProductModal({ initialIndex, isOpen, products, onClose });

  if (!mounted) return null;

  // ─── CONTROL MODAL CONTENT: Adjust these values to control modal size for different devices ───
  // Scale factor for 2xl devices (screens >= 1536px): reduces to 75% of normal size
  // Adjust this multiplier to control 2xl device modal size (0.75 = 75%, 0.85 = 85%, etc.)
  const is2xl = typeof window !== "undefined" && window.innerWidth >= 1536;
  const scale2xl = is2xl ? 0.75 : 1;

  const CENTER_H =
    Math.min(
      typeof window !== "undefined" ? window.innerHeight * 0.88 : 580,
      580,
    ) * scale2xl;

  return createPortal(
    <AnimatePresence>
      {isOpen && (
        <motion.div
          key="backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="fixed  inset-0 z-[5000] flex items-center justify-center bg-black/90 md:bg-black/75 backdrop-blur-xs overflow-hidden"
          onClick={onClose}
        >
          {isMobile ? (
            <motion.div
              key="mobile-stage"
              initial={{ y: "100%" }}
              animate={{ y: 0 }}
              exit={{ y: "100%" }}
              transition={{ type: "spring", damping: 25, stiffness: 200 }}
              className="relative w-full h-full bg-white"
              onClick={(e) => e.stopPropagation()}
            >
              <MobileTrack
                products={products}
                index={index}
                muted={muted}
                onNavigate={navigate}
                onMuteToggle={() => setMuted((m) => !m)}
                onClose={onClose}
              />
            </motion.div>
          ) : (
            <LiveProductModalPanel
              navigate={navigate}
              CENTER_H={CENTER_H}
              products={products}
              index={index}
              muted={muted}
              setMuted={setMuted}
              onClose={onClose}
            />
          )}
        </motion.div>
      )}
    </AnimatePresence>,
    document.body,
  );
}
