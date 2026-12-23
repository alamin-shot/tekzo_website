"use client";

import { useEffect } from "react";
import type { VoiceListeningModalProps } from "@/Components/ReuseableComponent/SearchBarParts/VoiceListeningModal/voiceListeningModal.types";
import ListeningSection from "@/Components/ReuseableComponent/SearchBarParts/VoiceListeningModal/ListeningSection";

// Centered voice-input overlay styled to match TEKZO's #002620 / secondary palette,
// showing live speech-to-text transcription while listening.
export default function VoiceListeningModal({
  isListening,
  liveTranscript,
  onStop,
}: VoiceListeningModalProps) {
  useEffect(() => {
    if (!isListening) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onStop();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [isListening, onStop]);

  if (!isListening) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Listening for voice search"
      onClick={onStop}
      className="tekzo-voice-backdrop fixed inset-0 z-[3100] bg-slate-900/45 backdrop-blur-sm flex items-center justify-center p-4"
    >
      <style>{`
        @keyframes tekzoWave {
          0%, 100% { transform: scaleY(0.35); }
          50% { transform: scaleY(1); }
        }
        @keyframes tekzoRipple {
          0% { transform: scale(0.7); opacity: 0.55; }
          100% { transform: scale(1.6); opacity: 0; }
        }
        @keyframes tekzoFade { from { opacity: 0; } to { opacity: 1; } }
        @keyframes tekzoPop {
          from { opacity: 0; transform: translateY(8px) scale(0.96); }
          to { opacity: 1; transform: translateY(0) scale(1); }
        }
        .tekzo-wave-bar {
          animation: tekzoWave 1.1s ease-in-out infinite;
          transform-origin: center;
        }
        .tekzo-ripple { animation: tekzoRipple 2.4s cubic-bezier(0.2, 0.6, 0.4, 1) infinite; }
        .tekzo-voice-backdrop { animation: tekzoFade 0.2s ease-out; }
        .tekzo-voice-card { animation: tekzoPop 0.25s cubic-bezier(0.2, 0.8, 0.3, 1); }
        @media (prefers-reduced-motion: reduce) {
          .tekzo-wave-bar, .tekzo-ripple, .tekzo-voice-backdrop, .tekzo-voice-card { animation: none; }
        }
      `}</style>

      <ListeningSection liveTranscript={liveTranscript} onStop={onStop} />
    </div>
  );
}
