import type { MouseEvent } from "react";
import { bindRecognitionHandlers } from "@/hooks/bindRecognitionHandlers";
import { ensureMicPermission } from "@/hooks/useVoiceSearch.helpers";
import { ERROR_MESSAGES } from "@/hooks/useVoiceSearch.data";
import type { UseVoiceSearchToggleListeningParams } from "@/hooks/useVoiceSearchToggleListening.data";

export function useVoiceSearchToggleListening({ voiceSearchState, stopListening, showVoiceError, onTranscript }: UseVoiceSearchToggleListeningParams) {
  const {
    clearVoiceError, isListening, recognitionRef, startingRef, setLiveTranscript,
    setIsListening,
  } = voiceSearchState;

  const toggleListening = async (e: MouseEvent<HTMLElement>) => {
    e.stopPropagation();
    e.preventDefault();
    clearVoiceError();

    if (isListening || recognitionRef.current) {
      stopListening();
      return;
    }

    if (startingRef.current || typeof window === "undefined") return;

    const SpeechRecognition =
      window.SpeechRecognition || window.webkitSpeechRecognition;

    if (!SpeechRecognition) {
      showVoiceError(
        window.isSecureContext === false
          ? "Voice search requires a secure (HTTPS) connection."
          : "Voice search isn't supported in this browser. Try Chrome or Edge.",
      );
      return;
    }

    startingRef.current = true;
    const permission = await ensureMicPermission();
    if (permission === "denied") {
      startingRef.current = false;
      showVoiceError(ERROR_MESSAGES["not-allowed"]);
      return;
    }
    if (permission === "not-found") {
      startingRef.current = false;
      showVoiceError(ERROR_MESSAGES["audio-capture"]);
      return;
    }

    const recognition = new SpeechRecognition();
    recognition.continuous = false;
    recognition.interimResults = true;
    recognition.lang = "en-US";

    bindRecognitionHandlers({ recognition, voiceSearchState, showVoiceError, onTranscript });

    try {
      recognitionRef.current = recognition;
      recognition.start();
    } catch {
      recognitionRef.current = null;
      startingRef.current = false;
      setLiveTranscript("");
      setIsListening(false);
      showVoiceError("Could not start voice search. Please try again.");
    }
  };

  return { toggleListening };
}
