import { useState, useRef, useCallback } from "react";
import type { SpeechRecognitionLike } from "@/types/search";

export function useVoiceSearchState() {
  const [isListening, setIsListening] = useState(false);
  const [liveTranscript, setLiveTranscript] = useState("");
  const [voiceError, setVoiceError] = useState<string | null>(null);
  const recognitionRef = useRef<SpeechRecognitionLike | null>(null);
  const startingRef = useRef(false);
  const errorTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const clearVoiceError = useCallback(() => {
    if (errorTimerRef.current) {
      clearTimeout(errorTimerRef.current);
      errorTimerRef.current = null;
    }
    setVoiceError(null);
  }, []);

  return {
    errorTimerRef, setVoiceError, recognitionRef, startingRef, setLiveTranscript,
    setIsListening, clearVoiceError, isListening, liveTranscript, voiceError,
  };
}
