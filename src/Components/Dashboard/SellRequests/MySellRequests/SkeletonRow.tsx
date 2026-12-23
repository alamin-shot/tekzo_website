import type { SkeletonRowProps } from "@/types/props/dashboard";

export function SkeletonRow({ isLast }: SkeletonRowProps) {
  return (
    <div
      className={`flex items-center gap-4 py-4.5 ${!isLast ? "border-b border-slate-100 dark:border-white/5" : ""}`}
    >
      <div className="w-16 h-16 rounded-2xl bg-slate-200 dark:bg-white/10 animate-pulse flex-shrink-0" />
      <div className="flex-1 space-y-2">
        <div className="h-4 w-40 bg-slate-200 dark:bg-white/10 rounded-lg animate-pulse" />
        <div className="h-3 w-24 bg-slate-100 dark:bg-white/5 rounded-lg animate-pulse" />
      </div>
      <div className="flex flex-col items-end gap-2">
        <div className="h-4 w-16 bg-slate-200 dark:bg-white/10 rounded-lg animate-pulse" />
        <div className="h-5 w-20 bg-slate-100 dark:bg-white/5 rounded-full animate-pulse" />
      </div>
    </div>
  );
}
