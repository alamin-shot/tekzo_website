import Image from "next/image";
import { formatBDT } from "@/helpers/formatBDT";
import type { CartPreviewItem } from "@/types/cart";

interface QtyListProps {
  shown: CartPreviewItem[];
  count: number;
  removing: string[];
  handleRemove: (item: CartPreviewItem) => void;
}

export default function QtyList({ shown, count, removing, handleRemove }: QtyListProps) {
  return (
    <ul className="max-h-[248px] overflow-y-auto overflow-x-hidden px-2">
      {shown.length === 0 ? (
        <li className="px-2 py-6 text-center text-xs text-slate-400">{count > 0 ? "Loading your cart…" : "Your cart is empty"}</li>
      ) : (
        shown.map((it) => (
          <li key={it.key} className={`fc-row group/row flex items-center gap-3 rounded-xl px-2 py-2 hover:bg-slate-50 ${removing.includes(it.key) ? "fc-row-out" : ""}`}>
            <span className="relative h-11 w-11 shrink-0 overflow-hidden rounded-lg bg-slate-100 ring-1 ring-slate-200/70">
              <Image src={it.image} alt={it.name} fill sizes="44px" className="object-contain p-1" />
            </span>
            <span className="min-w-0 flex-1">
              <span className="block truncate text-[13px] font-semibold leading-tight">{it.name}</span>
              <span className="mt-0.5 block text-[11px] text-slate-500">
                Qty {it.quantity}
                {it.price !== null ? <> · ৳ {formatBDT(it.price)}</> : null}
              </span>
            </span>
            <button
              type="button"
              onClick={() => handleRemove(it)}
              disabled={removing.includes(it.key)}
              aria-label={`Remove ${it.name} from cart`}
              title="Remove"
              className="fc-del grid h-8 w-8 shrink-0 place-items-center rounded-lg text-slate-400 transition hover:bg-red-50 hover:text-red-500 focus-visible:outline-2 focus-visible:outline-red-400 disabled:opacity-50"
            >
              <svg viewBox="0 0 24 24" className="h-[17px] w-[17px]" aria-hidden>
                <g className="fc-del-lid">
                  <path d="M3.5 6h17" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" />
                  <path d="M9 6V4.6A1.6 1.6 0 0 1 10.6 3h2.8A1.6 1.6 0 0 1 15 4.6V6" fill="none" stroke="currentColor" strokeWidth="1.9" />
                </g>
                <path d="M5.5 6l1 13.2A2 2 0 0 0 8.5 21h7a2 2 0 0 0 2-1.8L18.5 6" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinejoin="round" />
                <path d="M10 10.5v6M14 10.5v6" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
              </svg>
            </button>
          </li>
        ))
      )}
    </ul>
  );
}
