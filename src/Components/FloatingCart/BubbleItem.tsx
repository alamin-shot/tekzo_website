import type { useFloatingCart } from "@/Components/FloatingCart/hooks/useFloatingCart";

interface BubbleItemProps {
  floatingCart: ReturnType<typeof useFloatingCart>;
  open: boolean;
}

export default function BubbleItem({ floatingCart, open }: BubbleItemProps) {
  const {
    bump, btnRef, count, visible, pinnedOpen, refreshItems, setPinnedOpen, setJustAdded,
    badgeCount,
  } = floatingCart;

  return (
    <div className={`fc-car ${bump ? "fc-bump" : ""}`}>
      <span className="fc-halo" aria-hidden />
      <span className="fc-ring" aria-hidden />
      <span className="fc-lines" aria-hidden>
        <i />
        <i />
        <i />
      </span>
      <button
        ref={btnRef}
        type="button"
        className="fc-btn"
        aria-label={`Cart, ${count} item${count === 1 ? "" : "s"}`}
        aria-expanded={open && visible}
        onClick={() => {
          if (!pinnedOpen) refreshItems();
          setPinnedOpen((v) => !v);
          setJustAdded(false);
        }}
      >
        {/* only the cart itself drives out of the bubble now and then */}
        <span className="fc-drive" aria-hidden>
        <svg viewBox="0 0 32 32" className="fc-icon" aria-hidden>
          <path d="M3 6h3.2l3.1 14.2a2 2 0 0 0 2 1.6h11.9a2 2 0 0 0 1.9-1.5L27.6 11H8.1" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
          <g className="fc-wheel">
            <circle cx="12.5" cy="26.5" r="2.4" fill="none" stroke="currentColor" strokeWidth="2" />
            <path d="M12.5 24.1v4.8" stroke="currentColor" strokeWidth="1.4" />
          </g>
          <g className="fc-wheel">
            <circle cx="23" cy="26.5" r="2.4" fill="none" stroke="currentColor" strokeWidth="2" />
            <path d="M23 24.1v4.8" stroke="currentColor" strokeWidth="1.4" />
          </g>
        </svg>
        </span>
      </button>
      {badgeCount > 0 ? (
        <span className={`fc-badge ${bump ? "fc-pop" : ""}`} aria-hidden>
          {badgeCount > 99 ? "99+" : badgeCount}
        </span>
      ) : null}
      {bump ? (
        <span className="fc-plus" aria-hidden>
          +1
        </span>
      ) : null}
    </div>
  );
}
