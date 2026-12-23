import { mapList, fieldsOf } from "@/lib/json";
import { FiCheckCircle, FiLock } from "react-icons/fi";
import { nodeOf } from "@/lib/render";

interface CurrentTierListProps {
  activeBenefits: {};
}

export default function CurrentTierList({ activeBenefits }: CurrentTierListProps) {
  return (
    <div className="rounded-2xl border border-slate-100 dark:border-white/[0.06] divide-y divide-slate-100 dark:divide-white/[0.06] overflow-hidden">
      {mapList(activeBenefits, (benefit, i) => (
        <div
          key={i}
          className="flex items-center gap-3.5 px-5 py-4 hover:bg-slate-50/60 dark:hover:bg-white/[0.02] transition-colors"
        >
          {fieldsOf(benefit).available ? (
            <FiCheckCircle
              size={18}
              className="shrink-0 text-emerald-500"
            />
          ) : (
            <FiLock size={16} className="shrink-0 text-slate-400" />
          )}
          <p
            className={`text-sm ${
                    fieldsOf(benefit).available
                      ? "text-slate-800 dark:text-slate-200 font-semibold"
                      : "text-slate-400 dark:text-slate-500"
                  }`}
          >
            {nodeOf(fieldsOf(benefit).title)}
          </p>
        </div>
      ))}
    </div>
  );
}
