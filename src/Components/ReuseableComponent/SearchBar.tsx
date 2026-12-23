"use client";

import dynamic from "next/dynamic";
import VoiceListeningModal from "./SearchBarParts/VoiceListeningModal";
import { useSearchBar } from "@/Components/ReuseableComponent/SearchBar/hooks/useSearchBar";
import SearchBarPanel from "@/Components/ReuseableComponent/SearchBar/SearchBarPanel";

// framer-motion + the search results UI only ship to the client once the
// modal actually opens, instead of bloating every page's initial JS bundle
const SearchModalOverlay = dynamic(() => import("./SearchModalOverlay"), {
  ssr: false,
});

const SearchBar = () => {
  const searchBar = useSearchBar();
  const {
    isListening, liveTranscript, stopListening, hasOpenedSearch, isModalOpen,
    setIsModalOpen, searchQuery, results, isLoading, error, micRef, clearBtnRef, inputRef,
    voiceError,
  } = searchBar;

  return (
    <>
      <VoiceListeningModal
        isListening={isListening}
        liveTranscript={liveTranscript}
        onStop={stopListening}
      />
      {hasOpenedSearch && (
        <SearchModalOverlay
          isModalOpen={isModalOpen}
          setIsModalOpen={setIsModalOpen}
          searchQuery={searchQuery}
          searchResults={results}
          isLoading={isLoading}
          searchError={error}
          micRef={micRef}
          clearBtnRef={clearBtnRef}
          inputRef={inputRef}
        />
      )}

      <SearchBarPanel searchBar={searchBar} voiceError={voiceError} />
    </>
  );
};

export default SearchBar;
