import { useParams } from "next/navigation";
import { useState, useEffect } from "react";
import type { OrderDetailView, OrderTimelineEntry } from "@/types/props/dashboard";
import clientFetchAPI from "@/utils/clientFetchAPI";
import { rec, errMessage } from "@/lib/json";
import { getStatusMessage } from "@/Components/Dashboard/OrderDetail/OrderStatus/orderStatus.helpers";
import { STEPS } from "@/Components/Dashboard/OrderDetail/OrderStatus/orderStatus.data";
import { orderRecipientOf } from "@/lib/address";

export function useOrderStatus() {
  const { id } = useParams();

  const [order, setOrder] = useState<OrderDetailView | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<unknown>(null);

  useEffect(() => {
    const fetchOrder = async () => {
      try {
        const data = await clientFetchAPI(`/customer/orders/${String(id)}/detail`, "GET");
        const raw = rec(rec(data)?.data);

        const currentStatus = rec(raw?.status)?.name ?? "Pending";
        const isRejected = currentStatus === "Rejected";

        let timeline: OrderTimelineEntry[];

        if (isRejected) {
          timeline = [
            {
              date: raw?.date,
              time: raw?.time,
              status: "Rejected",
              message: getStatusMessage("Rejected"),
            },
          ];
        } else {
          const normalSteps = STEPS.filter((s) => s.label !== "Rejected");
          const normalIndex = normalSteps.findIndex((s) => s.label === currentStatus);

          timeline = normalSteps
            .slice(0, normalIndex + 1)
            .reverse()
            .map((step) => ({
              date: raw?.date,
              time: raw?.time,
              status: step.label,
              message: step.message,
            }));
        }

        setOrder({
          id: raw?.id,
          invoiceNumber: raw?.invoiceNumber,
          date: raw?.date,
          time: raw?.time,
          currentStatus,
          subtotal: raw?.subTotal ?? 0,
          shipping: raw?.shippingCharge ?? 0,
          timeline,
          recipient: orderRecipientOf(raw),
        });
      } catch (err) {
        setError(errMessage(err) || "Failed to load order.");
      } finally {
        setLoading(false);
      }
    };

    if (id) fetchOrder();
  }, [id]);

  return { loading, error, order };
}
