import type { NotchedCardProps, NotchedCardTone } from "@/types/props/dashboard";

const TONES: Record<NotchedCardTone, string> = {
  default: "bg-dash-card text-dash-text-primary",
  // Tekzo logo green (--dash-brand-green); slate-900 text is ≈6.1:1 on it.
  brand: "bg-[var(--dash-brand-green)] text-slate-900",
};

/**
 * Card with the "bitten" top-right corner. The notch is cut out with a mask
 * (notch-1 in dashboard-theme.css), so the page background shows through in
 * both themes. The actions sit outside the masked element so they stay visible.
 * Cards with actions get the hover style (.ov-hover-card in dashboard-theme.css).
 */
export default function NotchedCard({ children, actions, tone = "default", className = "" }: NotchedCardProps) {
  return (
    <div className={`relative h-full ${actions ? "ov-hover-card" : ""}`}>
      <section className={`ov-flow h-full rounded-[28px] p-5 transition-colors duration-200 ${TONES[tone]} ${actions ? "notch-1" : ""} ${className}`}>
        {children}
      </section>
      {actions ? <div className="ov-card-actions absolute right-0 top-0 z-10 flex">{actions}</div> : null}
    </div>
  );
}
