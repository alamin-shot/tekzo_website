import { formatBDT } from "@/helpers/formatBDT";
import PreFetchLink from "@/Components/ReuseableComponent/CustomUIComponent/PreFetchLink";
import type { MiniCartSectionProps } from "@/types/components/FloatingCart/MiniCartSection/miniCartSection.types";
import QtyList from "@/Components/FloatingCart/MiniCartSection/QtyList";

export default function MiniCartSection({
  floatingCart,
  open,
  shown,
  handleRemove,
  more,
  subtotal,
  cartHref,
}: MiniCartSectionProps) {
  const {
    visible, entering, count, justAdded, bump, removing, setPinnedOpen, setJustAdded,
  } = floatingCart;

  return (
    <div className="fc-panel" data-open={open && visible && !entering} role="dialog" aria-label="Cart preview" aria-hidden={!(open && visible)}>
      <div className="flex items-center justify-between px-4 pt-3.5 pb-2">
        <p className="text-sm font-bold">
          Your Cart <span className="font-semibold text-slate-400">({count})</span>
        </p>
        {justAdded ? (
          <span key={bump} className="fc-added inline-flex items-center gap-1 rounded-full bg-primary/10 px-2 py-0.5 text-[11px] font-bold text-primary">
            <svg viewBox="0 0 16 16" className="h-3 w-3" aria-hidden>
              <path d="M3 8.5l3 3 7-7" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
            Added to cart
          </span>
        ) : null}
      </div>

      <QtyList
        shown={shown}
        count={count}
        removing={removing}
        handleRemove={handleRemove}
      />
      {more > 0 ? <p className="px-4 pt-1 text-[11px] font-medium text-slate-400">+ {more} more item{more > 1 ? "s" : ""}</p> : null}

      <div className="mt-2 border-t border-slate-100 px-4 pb-4 pt-3">
        {subtotal > 0 ? (
          <div className="mb-3 flex items-center justify-between text-sm">
            <span className="text-slate-500">Subtotal</span>
            <span className="font-bold">৳ {formatBDT(subtotal)}</span>
          </div>
        ) : null}
        <PreFetchLink
          prefetch={false}
          href={cartHref}
          onClick={() => {
            setPinnedOpen(false);
            setJustAdded(false);
          }}
          className="flex w-full items-center justify-center gap-2 rounded-xl bg-primary py-2.5 text-sm font-bold text-white transition hover:brightness-110"
        >
          View cart &amp; checkout
          <svg viewBox="0 0 16 16" className="h-3.5 w-3.5" aria-hidden>
            <path d="M3 8h10M9 4l4 4-4 4" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </PreFetchLink>
      </div>
    </div>
  );
}
