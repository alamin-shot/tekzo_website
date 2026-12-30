"use client";

import { CheckCircle } from "lucide-react";
import PurchaseTracker from "@/Components/Tracker/PurchaseTracker";
import type { OrderSuccessClientProps } from "@/types/props/checkout";
import { useOrderSuccess } from "@/hooks/OrderSuccess/useOrderSuccess";
import OrderReceipt from "@/Components/OrderSuccess/OrderReceipt";
import EarnedPointsPopup from "@/Components/OrderSuccess/EarnedPointsPopup";

const OrderSuccessClient = ({ invoiceNumber, accessToken }: OrderSuccessClientProps) => {
  const { order, summary, handleInvoiceAction, loadingPdf } = useOrderSuccess({ invoiceNumber, accessToken });

  return (
    <>
      <PurchaseTracker order={order} />
      <EarnedPointsPopup order={order} />

      <div className="flex flex-col items-center py-10 md:py-16">
        <div className="w-full max-w-4xl bg-white rounded-3xl shadow-sm border border-gray-100 p-8 md:p-20 flex flex-col items-center text-center">
          <div className="mb-10 relative">
            <div className="bg-green-500 rounded-full p-5 text-white shadow-xl shadow-green-100 relative z-10">
              <CheckCircle className="w-14 h-14" />
            </div>
            <div className="absolute inset-0 animate-ping opacity-10 bg-green-400 rounded-full"></div>
          </div>

          <OrderReceipt
            invoiceNumber={invoiceNumber}
            summary={summary}
            handleInvoiceAction={handleInvoiceAction}
            loadingPdf={loadingPdf}
          />
        </div>
      </div>
    </>
  );
};

export default OrderSuccessClient;
