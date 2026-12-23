"use client";
import type { SearchModalOverlayProps } from "@/types/search";

import { motion, AnimatePresence } from "framer-motion";
import ModalContent from "../SearchModal/ModalContent";
import { useSearchModalOverlay } from "@/Components/ReuseableComponent/SearchModalOverlay/hooks/useSearchModalOverlay";

// Split out from Banner so framer-motion + the search results UI (and their
// own data fetching) only ship to the client once the modal actually opens,
// instead of bloating every page's initial JS bundle.
export default function SearchModalOverlay({
  isModalOpen,
  setIsModalOpen,
  searchQuery,
  searchResults,
  isLoading,
  searchError,
  micRef, clearBtnRef, inputRef,
}: SearchModalOverlayProps) {
  const { modalRef } = useSearchModalOverlay({ isModalOpen, micRef, clearBtnRef, inputRef, setIsModalOpen });

  return (
    <>
      <AnimatePresence>
        {isModalOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsModalOpen(false)}
            onTouchMove={(e) => e.preventDefault()}
            className="fixed inset-0 bg-black/50 lg:backdrop-blur-sm z-[2800] pointer-events-auto touch-none overscroll-none"
          />
        )}
      </AnimatePresence>

      <AnimatePresence>
        {isModalOpen && (
          <motion.div
            ref={modalRef}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed lg:absolute top-0 left-0 right-0 lg:left-1/2 lg:right-auto lg:-translate-x-1/2 w-screen lg:w-[80%] h-screen lg:h-[calc(94vh-40px)] bg-dark lg:shadow-2xl lg:rounded-[50px] z-[2900] overflow-hidden flex flex-col overscroll-contain"
          >
            <div className="flex-1 overflow-y-auto overflow-x-hidden bg-dark mt-17 lg:mt-17 mb-[150px] lg:mb-6 overscroll-contain">
              <div className="px-4 lg:px-6">
                <ModalContent
                  searchQuery={searchQuery}
                  searchResults={searchResults}
                  isLoading={isLoading}
                  searchError={searchError}
                  setIsModalOpen={setIsModalOpen}
                />
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
