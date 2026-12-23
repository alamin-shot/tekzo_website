import { Sun, Moon } from "lucide-react";

/**
 * Seamless Sun ↔ Moon icon transition.
 * Both icons stay permanently mounted to guarantee zero blank, flickering,
 * or empty state at any point in time during the animation.
 */
export function ThemeToggleIcon({ isLight, className = "w-4 h-4" }: { isLight: boolean; className?: string }) {
  return (
    <span
      className={`relative inline-flex items-center justify-center pointer-events-none select-none ${className}`}
      aria-hidden="true"
    >
      {/* Sun Icon (Amber Glow - active in Dark mode) */}
      <span
        className={`absolute inset-0 flex items-center justify-center transition-all duration-300 ease-out ${
          isLight
            ? "opacity-0 scale-[0.4] rotate-90"
            : "opacity-100 scale-100 rotate-0"
        }`}
      >
        <Sun className="w-full h-full text-amber-400 shrink-0" strokeWidth={2.2} />
      </span>

      {/* Moon Icon (Sky Blue - active in Light mode) */}
      <span
        className={`absolute inset-0 flex items-center justify-center transition-all duration-300 ease-out ${
          isLight
            ? "opacity-100 scale-100 rotate-0"
            : "opacity-0 scale-[0.4] -rotate-90"
        }`}
      >
        <Moon className="w-full h-full text-sky-600 shrink-0" strokeWidth={2.2} />
      </span>
    </span>
  );
}
