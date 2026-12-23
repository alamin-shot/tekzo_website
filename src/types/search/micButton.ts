import type { Dispatch, MouseEvent, RefObject, SetStateAction } from "react";
import type { SearchProduct } from "@/types/product";

export type MicButtonProps = {
  className?: string;
  isListening: boolean;
  onClick: (e: MouseEvent<HTMLElement>) => void;
  micRef: RefObject<HTMLButtonElement | null>;
};

export type SearchBarActionProps = {
  isModalOpen: boolean;
  onClose: () => void;
};

export type SearchInputProps = {
  value: string;
  /** Enter / the keyboard's search key. */
  onSubmit: () => void;
  /** Receives the input's new text (SearchBar passes its setSearchQuery). */
  onChange: (value: string) => void;
  onFocus: () => void;
  isModalOpen: boolean;
  isListening: boolean;
  inputRef: RefObject<HTMLInputElement | null>;
  clearBtnRef: RefObject<HTMLButtonElement | null>;
};

export type SearchModalOverlayProps = {
  isModalOpen: boolean;
  setIsModalOpen: Dispatch<SetStateAction<boolean>>;
  searchQuery: string;
  searchResults: SearchProduct[];
  isLoading: boolean;
  searchError: string | null;
  micRef: RefObject<HTMLButtonElement | null>;
  clearBtnRef: RefObject<HTMLButtonElement | null>;
  inputRef: RefObject<HTMLInputElement | null>;
};

/** Search modal content */
export type SearchModalContentProps = {
  searchQuery: string;
  searchResults: SearchProduct[];
  isLoading: boolean;
  searchError: string | null;
  setIsModalOpen: Dispatch<SetStateAction<boolean>>;
};

export type SearchResultsProps = {
  searchQuery: string;
  searchResults: SearchProduct[];
  isLoading: boolean;
  searchError: string | null;
  onSelect: () => void;
};
