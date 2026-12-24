import { formatNumber } from "@/lib/formatNumber";

export function StatusLine({ total, pending }: { total?: number; pending: boolean }) {
  return (
    <div className="flex items-center gap-2 text-[12px] text-gray-500" aria-live="polite">
      <span className="relative flex w-2 h-2">
        {pending ? <span className="absolute inset-0 rounded-full bg-[#E06D53] animate-ping opacity-75" /> : null}
        <span className={`relative w-2 h-2 rounded-full ${pending ? "bg-[#E06D53]" : "bg-[#0D7A6F]"}`} />
      </span>
      {pending ? (
        <span>Updating results…</span>
      ) : typeof total === "number" ? (
        <span>
          Showing <span className="font-semibold text-gray-900">{formatNumber(total)}</span> {total === 1 ? "product" : "products"}
        </span>
      ) : (
        <span>Results are up to date</span>
      )}
    </div>
  );
}
