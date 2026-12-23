import { fieldsOf } from "@/lib/json";
import { useState, type MouseEvent as ReactMouseEvent } from "react";
import { orderStatusBadge } from "@/helpers/Dashboard/orderStatus";
import { downloadInvoice } from "@/helpers/Dashboard/Orders/OrderHistory/orderHistory.helpers";

interface UseOrderRowParams {
  order: unknown;
}

export function useOrderRow({ order }: UseOrderRowParams) {
  const o = fieldsOf(order);
  const [dlLoading, setDlLoading] = useState(false);
  const badge = orderStatusBadge(o.status);
  const StatusIcon = badge.icon;

  const handleDownload = async (e: ReactMouseEvent<HTMLButtonElement>) => {
    e.preventDefault();
    setDlLoading(true);
    try {
      await downloadInvoice(o.invoice_number, o.access_token);
    } catch {
      alert("Failed to download invoice. Please try again.");
    } finally {
      setDlLoading(false);
    }
  };

  return { o, badge, StatusIcon, handleDownload, dlLoading };
}
