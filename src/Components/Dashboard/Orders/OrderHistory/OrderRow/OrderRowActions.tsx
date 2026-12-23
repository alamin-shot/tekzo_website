import { Loader2, Download, CreditCard } from "lucide-react";
import { isOrderPayable } from "@/lib/dashboard/orderStatus";
import type { useOrderRow } from "@/Components/Dashboard/Orders/OrderHistory/OrderRow/hooks/useOrderRow";

type OrderRowActionsProps = Pick<
  ReturnType<typeof useOrderRow>,
  | "handleDownload" | "dlLoading"
> & {
  order: unknown;
  onPayNow: (order: unknown) => void;
};

export default function OrderRowActions({ handleDownload, dlLoading, order, onPayNow }: OrderRowActionsProps) {
  return (
    <td className="px-6 py-4 whitespace-nowrap">
      <div className="flex items-center gap-2">
        {/* Invoice Download */}
        <button
          onClick={handleDownload}
          disabled={dlLoading}
          title="Download Invoice"
          className="dash-btn dash-btn-secondary inline-flex items-center gap-1.5 text-xs px-3 py-1.5"
        >
          {dlLoading ? (
            <Loader2 size={12} className="animate-spin" />
          ) : (
            <Download size={12} />
          )}
          <span>Invoice</span>
        </button>

        {/* Pay Now */}
        {isOrderPayable(order) && (
          <button
            onClick={() => onPayNow(order)}
            className="dash-btn dash-btn-primary inline-flex items-center gap-1 text-xs px-3 py-1.5"
          >
            <CreditCard size={12} />
            <span>Pay Now</span>
          </button>
        )}
      </div>
    </td>
  );
}
