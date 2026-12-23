import MicButton from "@/Components/ReuseableComponent/SearchBarParts/MicButton";
import SearchInput from "@/Components/ReuseableComponent/SearchBarParts/SearchInput";
import SearchBarAction from "@/Components/ReuseableComponent/SearchBarParts/SearchBarAction";
import type { useSearchBar } from "@/Components/ReuseableComponent/SearchBar/hooks/useSearchBar";

interface SearchBarPanelProps {
  searchBar: ReturnType<typeof useSearchBar>;
  voiceError: string | null;
}

export default function SearchBarPanel({ searchBar, voiceError }: SearchBarPanelProps) {
  const {
    isModalOpen, setIsHovered, micProps, searchQuery, clearVoiceError, setSearchQuery,
    setIsModalOpen, isListening, inputRef, clearBtnRef, submitSearch,
  } = searchBar;

  return (
    <div
      className={`${isModalOpen ? "fixed top-0 right-0 left-0 p-3 lg:p-0 lg:absolute z-[2950]" : "lg:absolute top-0 right-0 left-0 z-[999]"}`}
    >
      <div className="flex justify-between mb-3 lg:mb-0 gap-2 lg:relative lg:px-0 ">
        <div
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
          className={`relative lg:flex lg:justify-center w-full items-stretch lg:bg-[url('/search-bar-notch-eff4f4.svg')] bg-no-repeat bg-position-[center_top] lg:h-8 xl:h-10 2xl:h-12 lg:bg-[length:50%_auto] ${isModalOpen ? "z-[2950]" : "z-[999]"}`}
        >
          {/* Mobile Mic */}
          <MicButton {...micProps} className="absolute left-3 top-1/2 -translate-y-1/2 z-[200] flex items-center justify-center w-7 h-7 lg:hidden" />

          <SearchInput
            value={searchQuery}
            onSubmit={submitSearch}
            onChange={(value) => {
              clearVoiceError();
              setSearchQuery(value);
            }}
            onFocus={() => setIsModalOpen(true)}
            isModalOpen={isModalOpen}
            isListening={isListening}
            inputRef={inputRef}
            clearBtnRef={clearBtnRef}
          />

          {/* Desktop Mic */}
          <MicButton {...micProps} className="hidden lg:flex absolute top-1/2 -translate-y-1/2 ml-[41%] w-8 h-8 items-center justify-center z-[200]" />
        </div>

        <SearchBarAction
          isModalOpen={isModalOpen}
          onClose={() => {
            setSearchQuery("");
            setIsModalOpen(false);
          }}
        />
      </div>

      {voiceError && (
        <div
          role="status"
          aria-live="polite"
          className="mx-auto mt-1.5 w-fit max-w-[90vw] rounded-full bg-zinc-900/95 px-3.5 py-1.5 text-xs text-white shadow-lg flex items-center gap-2 z-[2960] relative"
        >
          <span>{voiceError}</span>
          <button
            type="button"
            onClick={clearVoiceError}
            className="text-zinc-400 hover:text-white leading-none cursor-pointer"
            aria-label="Dismiss voice search message"
          >
            ×
          </button>
        </div>
      )}
    </div>
  );
}
