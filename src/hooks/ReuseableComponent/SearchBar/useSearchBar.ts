import { useState, useRef } from "react";
import { useRouter } from "next/navigation";
import { useProductSearch } from "@/hooks/useProductSearch";
import { useVoiceSearch } from "@/hooks/useVoiceSearch";

export function useSearchBar() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  // Once true, stays true: keeps SearchModalOverlay (and framer-motion) out of
  // the bundle until first interaction, but mounted afterwards so its own
  // AnimatePresence can still play the close animation.
  const [hasOpenedSearch, setHasOpenedSearch] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [isHovered, setIsHovered] = useState(false);

  if (isModalOpen && !hasOpenedSearch) {
    setHasOpenedSearch(true);
  }

  const inputRef = useRef<HTMLInputElement>(null);
  const micRef = useRef<HTMLButtonElement>(null);
  const clearBtnRef = useRef<HTMLButtonElement>(null);

  const router = useRouter();
  const { results, isLoading, error } = useProductSearch(searchQuery);
  const { isListening, liveTranscript, voiceError, clearVoiceError, stopListening, toggleListening } = useVoiceSearch((transcript: string) => {
    setSearchQuery(transcript);
    setIsModalOpen(true);
  });

  // Enter opens the full results page, like "View All".
  const submitSearch = () => {
    const term = searchQuery.trim();
    if (!term) return;
    inputRef.current?.blur();
    setIsModalOpen(false);
    router.push(`/search?search=${encodeURIComponent(term)}`);
  };

  const micProps = { isListening, onClick: toggleListening, micRef };

  return {
    isListening, liveTranscript, stopListening, hasOpenedSearch, isModalOpen,
    setIsModalOpen, searchQuery, results, isLoading, error, micRef, clearBtnRef, inputRef,
    setIsHovered, micProps, clearVoiceError, setSearchQuery, voiceError,
    submitSearch,
  };
}
