// ─── Helpers ──────────────────────────────────────────────────────────────────
// ─── Skeleton ─────────────────────────────────────────────────────────────────
export function SkeletonRow() {
  return (
    <tr className="border-b border-slate-100 dark:border-white/[0.04]">
      {Array.from({ length: 8 }).map((_, i) => (
        <td key={i} className="px-6 py-4">
          <div className="h-4 bg-slate-200/80 dark:bg-white/10 rounded-lg animate-pulse w-3/4" />
        </td>
      ))}
    </tr>
  );
}
