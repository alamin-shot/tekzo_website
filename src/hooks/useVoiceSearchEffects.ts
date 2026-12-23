import { useCallback, useEffect } from "react";
import type { useVoiceSearchState } from "@/hooks/useVoiceSearchState";

interface UseVoiceSearchEffectsParams {
  voiceSearchState: ReturnType<typeof useVoiceSearchState>;
}

export function useVoiceSearchEffects({ voiceSearchState }: UseVoiceSearchEffectsParams) {
  const {
    errorTimerRef, setVoiceError, recognitionRef, startingRef, setLiveTranscript,
    setIsListening,
  } = voiceSearchState;

  const showVoiceError = useCallback((message: string) => {
    if (errorTimerRef.current) clearTimeout(errorTimerRef.current);
    setVoiceError(message);
    errorTimerRef.current = setTimeout(() => {
      setVoiceError(null);
      errorTimerRef.current = null;
    }, 4500);
  }, [errorTimerRef, setVoiceError]);

  useEffect(() => {
    return () => {
      if (errorTimerRef.current) clearTimeout(errorTimerRef.current);
      try {
        recognitionRef.current?.abort?.() ?? recognitionRef.current?.stop();
      } catch {
        // Ignore cleanup errors if recognition was never started or already ended.
      }
      recognitionRef.current = null;
    };
  }, [errorTimerRef, recognitionRef]);

  const stopListening = useCallback(() => {
    try {
      recognitionRef.current?.stop();
    } catch {
      // Ignore stop errors.
    }
    recognitionRef.current = null;
    startingRef.current = false;
    setLiveTranscript("");
    setIsListening(false);
  }, [recognitionRef, setIsListening, setLiveTranscript, startingRef]);

  return { stopListening, showVoiceError };
}
