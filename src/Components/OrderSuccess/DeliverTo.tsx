import type { DeliverToProps } from "@/types/address";

// "Deliver to" receiver of an order sent to someone else. Renders nothing without one.
export default function DeliverTo({ recipient, variant = "line", className = "" }: DeliverToProps) {
  if (!recipient) return null;
  const who = recipient.phone ? `${recipient.name}, ${recipient.phone}` : recipient.name;

  if (variant === "row") {
    return (
      <div className={`flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1 text-xs ${className}`}>
        <span className="font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">Deliver to</span>
        <span className="font-semibold text-slate-800 dark:text-slate-200">{who}</span>
      </div>
    );
  }

  return <p className={`text-sm font-semibold text-gray-700 ${className}`}>Delivering to {who}</p>;
}
