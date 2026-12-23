import type { VoiceSearchState } from "@/types/search";
import { useVoiceSearchState } from "@/hooks/useVoiceSearchState";
import { useVoiceSearchEffects } from "@/hooks/useVoiceSearchEffects";
import { useVoiceSearchToggleListening } from "@/hooks/useVoiceSearchToggleListening";

// Browser speech-to-text for the search bar (Chrome/Edge/Safari).
// Calls onTranscript with the recognized text and surfaces actionable errors.
export function useVoiceSearch(onTranscript: (transcript: string) => void): VoiceSearchState {
  const voiceSearchState = useVoiceSearchState();
  const { clearVoiceError, isListening, liveTranscript, voiceError } = voiceSearchState;

  const { stopListening, showVoiceError } = useVoiceSearchEffects({ voiceSearchState });

  const { toggleListening } = useVoiceSearchToggleListening({ voiceSearchState, stopListening, showVoiceError, onTranscript });

  return { isListening, liveTranscript, voiceError, clearVoiceError, stopListening, toggleListening };
}
