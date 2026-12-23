import { useEffect } from "react";
import type { VoiceListeningModalProps } from "@/types/components/ReuseableComponent/SearchBarParts/VoiceListeningModal/voiceListeningModal.types";

export function useStopOnEscape(isListening: VoiceListeningModalProps["isListening"], onStop: VoiceListeningModalProps["onStop"]): void {
  useEffect(() => {
    if (!isListening) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onStop();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [isListening, onStop]);
}
