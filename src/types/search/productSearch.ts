import type { MouseEvent } from "react";
import type { SearchProduct } from "@/types/product";

/** useProductSearch(): debounced /api/search results. */
export type ProductSearchState = {
  results: SearchProduct[];
  isLoading: boolean;
  error: string | null;
};

export type SpeechRecognitionErrorEventLike = {
  error?: string;
  message?: string;
};

/** Minimal Web Speech API recognizer (not declared by lib.dom; webkit-prefixed in Chrome/Safari). */
export type SpeechRecognitionLike = {
  continuous: boolean;
  interimResults: boolean;
  lang: string;
  onstart: (() => void) | null;
  onresult: ((event: SpeechRecognitionResultEventLike) => void) | null;
  onend: (() => void) | null;
  onerror: ((event: SpeechRecognitionErrorEventLike) => void) | null;
  start: () => void;
  stop: () => void;
  abort?: () => void;
};

export type SpeechRecognitionResultLike = ArrayLike<{ transcript: string }> & {
  isFinal?: boolean;
};

export type SpeechRecognitionResultEventLike = {
  results: ArrayLike<SpeechRecognitionResultLike>;
};

export type SpeechRecognitionCtor = new () => SpeechRecognitionLike;

/** useVoiceSearch() */
export type VoiceSearchState = {
  isListening: boolean;
  liveTranscript: string;
  voiceError: string | null;
  clearVoiceError: () => void;
  stopListening: () => void;
  toggleListening: (e: MouseEvent<HTMLElement>) => void;
};

/** Search bar parts */
export type MicIconProps = {
  size?: number;
  isListening: boolean;
};
