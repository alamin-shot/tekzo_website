import { nodeOf, str } from "@/lib/render";
import Image from "next/image";
import { mediaSrc } from "@/helpers/media";
import { FiLock } from "react-icons/fi";
import type { Dispatch } from "react";
import type { JsonRecord } from "@/types/json";

interface TierTabButtonProps {
  setActiveId: Dispatch<unknown>;
  t: JsonRecord;
  isActive: boolean;
  style: { color: string; gradient: string; accent: string; };
  status: "future" | "current" | "unlocked";
}

export default function TierTabButton({ setActiveId, t, isActive, style, status }: TierTabButtonProps) {
  return (
    <button
      type="button"
      onClick={() => setActiveId(t.id)}
      className={`relative flex flex-col justify-center items-center rounded-3xl overflow-hidden px-4 py-6 transition-all duration-300 ease-in-out border cursor-pointer ${
                  isActive
                    ? "shadow-md scale-[1.02] border-sky-500 ring-2 ring-sky-500/20"
                    : "bg-white dark:bg-[#0f182c] border-slate-200/80 dark:border-white/[0.08] hover:border-slate-300 dark:hover:border-white/20"
                }`}
      style={
        !t.banner && isActive
          ? { background: style.gradient }
          : {}
      }
    >
      {/* Banner background */}
      {nodeOf(t.banner && (
        <>
          <Image
            src={mediaSrc(t.banner)}
            alt={str(t.status_name) ?? ""}
            fill sizes="(max-width: 1023px) 100vw, 33vw"
            className="object-cover"
          />
          <div
            className={`absolute inset-0 transition-all duration-300 ${
                        isActive ? "bg-black/75" : "bg-black/35"
                      }`}
          />
        </>
      ))}

      {/* Status badge */}
      {status === "unlocked" && (
        <span className="absolute top-3 right-3 z-10 bg-emerald-500 text-white text-[9px] px-2 py-0.5 rounded-full font-bold uppercase tracking-wider shadow-sm">
          ✓ Unlocked
        </span>
      )}
      {status === "current" && (
        <span className="absolute top-3 right-3 z-10 bg-amber-500 text-white text-[9px] px-2 py-0.5 rounded-full font-bold uppercase tracking-wider shadow-sm">
          Current
        </span>
      )}
      {status === "future" && (
        <FiLock
          size={13}
          className="absolute top-3 right-3 z-10 text-slate-400"
        />
      )}

      {/* Logo */}
      {nodeOf(t.logo && (
        <div className="relative z-10 mb-2.5">
          <Image
            src={mediaSrc(t.logo)}
            alt={str(t.status_name) ?? ""}
            width={40}
            height={40}
            className="w-10 h-10 object-contain rounded-xl bg-white/10 backdrop-blur-sm p-1.5"
          />
        </div>
      ))}

      <p
        className={`relative z-10 text-sm sm:text-base font-bold transition-colors duration-300 ${
                    t.banner || isActive ? "text-white" : "text-slate-900 dark:text-white"
                  }`}
      >
        {nodeOf(t.status_name)}
      </p>
      <p
        className={`relative z-10 text-xs mt-0.5 transition-colors duration-300 text-center ${
                    t.banner || isActive ? "text-slate-300" : "text-slate-500 dark:text-slate-400"
                  }`}
      >
        {nodeOf(t.tagline)}
      </p>
    </button>
  );
}
