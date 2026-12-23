import { nodeOf } from "@/lib/render";
import DeliverTo from "@/Components/OrderSuccess/DeliverTo";
import ShippingDiscountTotalList from "@/Components/OrderSuccess/ShippingDiscountTotalList";
import ReceiptActions from "@/Components/OrderSuccess/ReceiptActions";
import Link from "next/link";
import { Home, ShoppingBag } from "lucide-react";
import type { OrderSummaryView } from "@/types/props/checkout";
import type { useOrderSuccess } from "@/Components/OrderSuccess/hooks/useOrderSuccess";

type OrderReceiptProps = Pick<
  ReturnType<typeof useOrderSuccess>,
  | "handleInvoiceAction" | "loadingPdf"
> & {
  invoiceNumber: unknown;
  summary: OrderSummaryView | null;
};

export default function OrderReceipt({ invoiceNumber, summary, handleInvoiceAction, loadingPdf }: OrderReceiptProps) {
  return (
    <div className="space-y-6">
      <h2 className="text-2xl md:text-3xl font-bold text-gray-900">
        Thank You for Your Purchase!
      </h2>

      <p className="text-gray-600 text-lg leading-relaxed max-w-2xl mx-auto">
        We appreciate your trust in{" "}
        <span className="font-bold text-primary">TEKZO</span>, one of the
        leading gadget importers in Bangladesh. Your order
        <span className="font-mono font-medium text-gray-800 bg-gray-100 px-2 py-0.5 rounded ml-1">
          #{nodeOf(invoiceNumber || "N/A")}
        </span>{" "}
        has been successfully processed.
      </p>

      {summary && (summary.recipient || summary.deliveryAddress) && (
        <div className="space-y-1">
          <DeliverTo recipient={summary.recipient} />
          {summary.deliveryAddress && <p className="text-sm text-gray-500">{summary.deliveryAddress}</p>}
        </div>
      )}

      {summary?.paymentPending && (
        <p className="text-amber-600 text-sm">Confirming your payment… this can take a few seconds.</p>
      )}

      {summary && summary.lines.length > 0 && (
        <ShippingDiscountTotalList summary={summary} />
      )}

      {invoiceNumber ? (
        <ReceiptActions
          handleInvoiceAction={handleInvoiceAction}
          loadingPdf={loadingPdf}
        />
      ) : (
        <p className="text-amber-600">
          Order details are currently being updated.
        </p>
      )}

      <div className="flex flex-wrap justify-center gap-4 md:gap-8 pt-10 border-t border-gray-50 mt-10">
        <Link
          href="/"
          className="group flex items-center gap-2 px-4 py-2 text-sm font-medium text-gray-500 hover:text-primary hover:bg-primary/5 rounded-full transition-all duration-300"
        >
          <Home className="w-4 h-4 " />
          <span>Back to Home</span>
        </Link>

        <Link
          href="/shop"
          className="group flex items-center gap-2 px-4 py-2 text-sm font-medium text-gray-500 hover:text-primary hover:bg-primary/5 rounded-full transition-all duration-300"
        >
          <ShoppingBag className="w-4 h-4 " />
          <span>Continue Shopping</span>
        </Link>
      </div>

      <p className="text-gray-400 text-sm mt-12 italic border-t pt-8">
        We hope you enjoy your new gadgets! If you have any questions, our
        customer service team is here to help.
      </p>
    </div>
  );
}
