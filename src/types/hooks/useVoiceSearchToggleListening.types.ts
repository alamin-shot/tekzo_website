import type { useVoiceSearchEffects } from "@/hooks/useVoiceSearchEffects";
import type { useVoiceSearchState } from "@/hooks/useVoiceSearchState";

export type UseVoiceSearchToggleListeningParams = Pick<
  ReturnType<typeof useVoiceSearchEffects>,
  | "stopListening" | "showVoiceError"
> & {
  voiceSearchState: ReturnType<typeof useVoiceSearchState>;
  onTranscript: (transcript: string) => void;
};
