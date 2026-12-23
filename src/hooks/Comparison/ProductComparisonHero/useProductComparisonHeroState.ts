import { useState, useRef } from "react";

export function useProductComparisonHeroState() {
  const [selectedProducts, setSelectedProducts] = useState<unknown[]>([null, null]);
  const [activeSlot, setActiveSlot] = useState(0);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [searchResults, setSearchResults] = useState<unknown>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [hasSearched, setHasSearched] = useState(false);
  const [searchError, setSearchError] = useState<unknown>(null);
  const [detailsLoading, setDetailsLoading] = useState([false, false]);
  const [detailsError, setDetailsError] = useState<unknown[]>([null, null]);

  const modalRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const clearBtnRef = useRef<HTMLButtonElement>(null);

  return {
    setSelectedProducts, setActiveSlot, setSearchQuery, setSearchResults, setHasSearched,
    setSearchError, setIsModalOpen, setDetailsError, setDetailsLoading, activeSlot,
    isModalOpen, searchQuery, setIsLoading, clearBtnRef, modalRef, inputRef,
    selectedProducts, detailsLoading, detailsError, searchError, isLoading, searchResults,
    hasSearched,
  };
}
