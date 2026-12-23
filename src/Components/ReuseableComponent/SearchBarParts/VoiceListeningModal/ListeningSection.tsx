import { IoCloseOutline } from "react-icons/io5";

interface ListeningSectionProps {
  liveTranscript: string;
  onStop: () => void;
}

export default function ListeningSection({ liveTranscript, onStop }: ListeningSectionProps) {
  return (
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
  );
}
