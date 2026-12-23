import { ERROR_MESSAGES } from "@/data/useVoiceSearch.data";
import type { UseVoiceSearchToggleListeningParams } from "@/types/hooks/useVoiceSearchToggleListening.types";

type BindRecognitionHandlersParams = Pick<UseVoiceSearchToggleListeningParams, "voiceSearchState" | "showVoiceError" | "onTranscript"> & {
  recognition: InstanceType<NonNullable<typeof window.SpeechRecognition>>;
};

/** Live transcript, final result and error handling of one listening session. */
export function bindRecognitionHandlers({ recognition, voiceSearchState, showVoiceError, onTranscript }: BindRecognitionHandlersParams): void {
  const { recognitionRef, startingRef, setLiveTranscript, setIsListening } = voiceSearchState;

  recognition.onstart = () => {
    startingRef.current = false;
    setLiveTranscript("");
    setIsListening(true);
  };
  recognition.onresult = ({ results }) => {
    let combined = "";
    let hasFinal = false;

    for (let i = 0; i < results.length; i += 1) {
      const result = results[i];
      const piece = result?.[0]?.transcript ?? "";
      combined += piece;
      if (result?.isFinal) hasFinal = true;
    }

    const trimmed = combined.trim();
    setLiveTranscript(trimmed);

    if (hasFinal) {
      if (trimmed) {
        onTranscript(trimmed);
      }
      recognitionRef.current = null;
      startingRef.current = false;
      setLiveTranscript("");
      setIsListening(false);
    }
  };
  recognition.onend = () => {
    recognitionRef.current = null;
    startingRef.current = false;
    setLiveTranscript("");
    setIsListening(false);
  };
  recognition.onerror = (event) => {
    recognitionRef.current = null;
    startingRef.current = false;
    setLiveTranscript("");
    setIsListening(false);
    if (event?.error && event.error !== "aborted") {
      showVoiceError(
        ERROR_MESSAGES[event.error] ?? "Voice search failed. Please try again.",
      );
    }
  };
}
