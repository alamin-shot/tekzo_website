import type { SkeletonRowProps } from "@/types/props/dashboard";

// Skeleton
export function SkeletonRow({ isLast }: SkeletonRowProps) {
  return (
    <div className={`flex flex-col lg:flex-row items-stretch gap-6 py-6 ${!isLast ? "border-b border-slate-100 dark:border-white/5" : ""}`}>
      <div className="flex-1 flex flex-col gap-4">
        <div className="flex items-center gap-4">
          <div className="w-16 h-16 rounded-2xl bg-slate-200 dark:bg-white/10 animate-pulse flex-shrink-0" />
          <div className="flex flex-col gap-2">
            <div className="h-4 w-36 bg-slate-200 dark:bg-white/10 rounded-lg animate-pulse" />
            <div className="h-3 w-16 bg-slate-200 dark:bg-white/10 rounded-lg animate-pulse" />
          </div>
        </div>
        <div className="flex gap-1">
          {[1, 2, 3, 4, 5].map((i) => (
            <div key={i} className="w-4 h-4 rounded bg-slate-200 dark:bg-white/10 animate-pulse" />
          ))}
        </div>
        <div className="space-y-2">
          <div className="h-3 w-20 bg-slate-200 dark:bg-white/10 rounded-lg animate-pulse" />
          <div className="h-16 w-full bg-slate-200 dark:bg-white/10 rounded-2xl animate-pulse" />
        </div>
      </div>

      <div className="w-full lg:w-px h-px lg:h-auto bg-slate-100 dark:bg-white/5" />

      <div className="flex divide-x divide-slate-100 dark:divide-white/5 lg:divide-x-0 gap-4 lg:gap-0">
        <div className="flex-1 lg:w-[150px] flex flex-col gap-3">
          <div className="h-3 w-16 bg-slate-200 dark:bg-white/10 rounded-lg animate-pulse" />
          <div className="h-14 w-24 bg-slate-200 dark:bg-white/10 rounded-2xl animate-pulse" />
        </div>
        <div className="flex-1 lg:w-[150px] pl-4 lg:pl-0 flex flex-col gap-3">
          <div className="h-3 w-16 bg-slate-200 dark:bg-white/10 rounded-lg animate-pulse" />
          <div className="w-16 h-16 rounded-2xl bg-slate-200 dark:bg-white/10 animate-pulse" />
        </div>
      </div>
    </div>
  );
}
