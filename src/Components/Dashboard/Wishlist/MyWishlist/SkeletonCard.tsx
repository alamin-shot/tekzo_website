export function SkeletonCard() {
  return (
    <div className="bg-white dark:bg-[#0f182c] rounded-3xl border border-slate-200/80 dark:border-white/10 overflow-hidden animate-pulse">
      <div className="h-12 bg-slate-100 dark:bg-white/5" />
      <div className="h-52 bg-slate-50 dark:bg-white/[0.02]" />
      <div className="p-5 space-y-2">
        <div className="h-4 bg-slate-200 dark:bg-white/10 rounded-lg w-3/4" />
        <div className="h-3 bg-slate-100 dark:bg-white/5 rounded-lg w-1/2" />
      </div>
      <div className="p-5 pt-0 space-y-3">
        <div className="h-8 bg-slate-200 dark:bg-white/10 rounded-xl w-1/3" />
        <div className="h-12 bg-slate-200 dark:bg-white/10 rounded-xl w-full" />
      </div>
    </div>
  );
}
