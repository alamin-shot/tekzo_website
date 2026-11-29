"use client";

import { useEffect } from "react";
import { IoCloseOutline } from "react-icons/io5";

type VoiceListeningModalProps = {
  isListening: boolean;
  liveTranscript: string;
  onStop: () => void;
};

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

      <div
        onClick={(e) => e.stopPropagation()}
        className="tekzo-voice-card relative bg-white text-zinc-900 rounded-[28px] shadow-[0_24px_60px_rgba(15,23,42,0.25)] px-6 pt-9 pb-7 sm:px-8 w-full max-w-sm flex flex-col items-center text-center overflow-hidden"
      >
        {/* Soft brand wash behind the mic */}
        <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-0 h-40 bg-linear-to-b from-secondary/10 to-transparent" />

        {/* Mic with rings rippling outward while listening */}
        <div className="relative flex items-center justify-center w-28 h-28 mb-5">
          <span aria-hidden="true" className="tekzo-ripple absolute inset-0 rounded-full bg-secondary/25" />
          <span aria-hidden="true" style={{ animationDelay: "0.8s" }} className="tekzo-ripple absolute inset-0 rounded-full bg-secondary/25" />
          <span aria-hidden="true" style={{ animationDelay: "1.6s" }} className="tekzo-ripple absolute inset-0 rounded-full bg-secondary/25" />
          <span className="relative flex items-center justify-center w-16 h-16 rounded-full bg-linear-to-br from-secondary to-[#0b5f63] text-white shadow-[0_8px_24px_rgba(14,122,128,0.45)]">
            <svg
              width="28"
              height="28"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M12 1a3 3 0 0 0-3 3v8a3 3 0 0 0 6 0V4a3 3 0 0 0-3-3z" />
              <path d="M19 10v2a7 7 0 0 1-14 0v-2" />
              <line x1="12" y1="19" x2="12" y2="23" />
              <line x1="8" y1="23" x2="16" y2="23" />
            </svg>
          </span>
        </div>

        {/* Equalizer bars */}
        <div className="flex items-center justify-center gap-[5px] h-7 mb-3" aria-hidden="true">
          {[0.45, 0.3, 0.15, 0, 0.15, 0.3, 0.45].map((delay, idx) => (
            <span
              key={idx}
              style={{ animationDelay: `${delay}s`, height: `${[12, 18, 24, 28, 24, 18, 12][idx]}px` }}
              className="tekzo-wave-bar w-[5px] rounded-full bg-secondary"
            />
          ))}
        </div>

        <h3 className="text-lg sm:text-xl font-semibold tracking-tight text-zinc-900">
          Listening...
        </h3>

        {/* Live transcript preview */}
        <div className="mt-4 w-full min-h-[56px] px-4 py-3 rounded-2xl bg-zinc-100/80 flex items-center justify-center">
          {liveTranscript ? (
            <p className="text-sm sm:text-base font-medium text-zinc-900 break-words">
              &ldquo;{liveTranscript}&rdquo;
            </p>
          ) : (
            <p className="text-xs sm:text-sm text-zinc-500">
              Speak now to search for products...
            </p>
          )}
        </div>

        <button
          type="button"
          onClick={onStop}
          aria-label="Stop voice search"
          className="mt-6 w-12 h-12 rounded-full bg-white border border-zinc-200 text-zinc-600 shadow-sm flex items-center justify-center transition-colors cursor-pointer hover:bg-red-500 hover:border-red-500 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-secondary"
        >
          <IoCloseOutline size={24} />
        </button>
      </div>
    </div>
  );
}
