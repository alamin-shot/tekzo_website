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
      className="fixed inset-0 z-[3100] bg-black/55 backdrop-blur-xs flex items-center justify-center p-4"
    >
      <style>{`
        @keyframes tekzoWave {
          0%, 100% { transform: scaleY(0.45); opacity: 0.65; }
          50% { transform: scaleY(1); opacity: 1; }
        }
        .tekzo-wave-bar {
          animation: tekzoWave 1s ease-in-out infinite;
          transform-origin: center;
        }
      `}</style>

      <div
        onClick={(e) => e.stopPropagation()}
        className="relative bg-white text-zinc-900 border border-zinc-200/80 rounded-3xl shadow-2xl px-6 py-7 w-full max-w-sm flex flex-col items-center text-center overflow-hidden"
      >
        {/* Contained mic badge with subtle teal glow */}
        <div className="relative flex items-center justify-center w-20 h-20 mb-4">
          <span className="absolute inset-0 rounded-full bg-secondary/15 animate-pulse" />
          <span className="relative flex items-center justify-center w-14 h-14 rounded-full bg-secondary text-white shadow-md ring-4 ring-secondary/15">
            <svg
              width="24"
              height="24"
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
        <div className="flex items-center justify-center gap-1 h-5 mb-2" aria-hidden="true">
          {[0, 0.15, 0.3, 0.15, 0].map((delay, idx) => (
            <span
              key={idx}
              style={{ animationDelay: `${delay}s` }}
              className="tekzo-wave-bar w-1 h-4 rounded-full bg-secondary"
            />
          ))}
        </div>

        <h3 className="text-base font-semibold tracking-wide text-zinc-900">
          Listening...
        </h3>

        {/* Live transcript preview */}
        <div className="mt-2 w-full min-h-[40px] px-2 py-2 flex items-center justify-center">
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
          className="mt-5 w-11 h-11 rounded-full bg-red-400 hover:bg-red-500 text-white shadow-sm flex items-center justify-center transition-colors cursor-pointer"
        >
          <IoCloseOutline size={24} />
        </button>
      </div>
    </div>
  );
}
