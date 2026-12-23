import { FiAward } from "react-icons/fi";
import { nodeOf } from "@/lib/render";
import { localeOpt } from "@/lib/json";
import Image from "next/image";
import type { JsonRecord } from "@/types/json";

interface EliteHeroProps {
  elite: JsonRecord | undefined;
  totalPoints: {};
}

export default function EliteHero({ elite, totalPoints }: EliteHeroProps) {
  return (
    <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-slate-900 via-[#0d1627] to-[#070c17] border border-white/[0.08] p-7 sm:p-9 shadow-xl text-white">
      <div className="absolute top-0 right-0 w-96 h-96 bg-amber-500/10 rounded-full blur-3xl pointer-events-none -mr-20 -mt-20" />
      <div className="absolute bottom-0 left-0 w-64 h-64 bg-sky-500/10 rounded-full blur-2xl pointer-events-none -ml-10 -mb-10" />

      <div className="relative z-10 flex flex-col sm:flex-row items-center justify-between gap-6">
        <div className="text-center sm:text-left">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/[0.08] border border-white/10 text-amber-400 text-xs font-bold uppercase tracking-wider mb-3">
            <FiAward size={14} />
            <span>Membership Privileges</span>
          </div>
          <h1 className="text-2xl sm:text-3xl lg:text-4xl font-black text-white leading-tight tracking-tight">
            {nodeOf(elite?.status_name ?? "Prestigious Member")}
          </h1>
          <p className="text-slate-300 mt-1.5 text-xs sm:text-sm max-w-md leading-relaxed">
            {nodeOf(elite?.tagline ?? "Unlock higher reward tiers and exclusive privileges with every order.")}
          </p>

          <div className="mt-5 inline-flex items-center gap-3 px-4 py-2.5 rounded-2xl bg-white/[0.06] border border-white/10 backdrop-blur-md">
            <span className="text-xs text-slate-400 font-bold uppercase tracking-wider">
              Available Balance
            </span>
            <span className="text-amber-400 font-mono font-black text-lg sm:text-xl tracking-tight">
              {localeOpt(totalPoints)} PTS
            </span>
          </div>
        </div>

        <div className="relative shrink-0 opacity-95 drop-shadow-2xl">
          <Image
            src="/dashboard/points.svg"
            alt="points"
            width={200}
            height={200}
            className="w-28 lg:w-36 drop-shadow-[0_10px_24px_rgba(245,158,11,0.25)]"
          />
        </div>
      </div>
    </div>
  );
}
