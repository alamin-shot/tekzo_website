import { Eye, Download } from "lucide-react";
import type { useOrderSuccess } from "@/Components/OrderSuccess/hooks/useOrderSuccess";

type ReceiptActionsProps = Pick<
  ReturnType<typeof useOrderSuccess>,
  | "handleInvoiceAction" | "loadingPdf"
>;

export default function ReceiptActions({ handleInvoiceAction, loadingPdf }: ReceiptActionsProps) {
  return (
    <div className="pt-6 border-t border-gray-50">
      <p className="text-gray-500 mb-6 font-medium">
        Need a copy of your receipt?
      </p>
      <div className="flex flex-col sm:flex-row justify-center gap-4">
        {/* Preview Button */}
        <button
          onClick={() => handleInvoiceAction(true)}
          disabled={loadingPdf}
          className="flex items-center justify-center gap-2 bg-secondary hover:opacity-90 text-white font-semibold py-3.5 px-8 rounded-xl transition-all shadow-lg active:scale-95 disabled:opacity-50"
        >
          <Eye className="w-5 h-5" />
          {loadingPdf ? "Loading..." : "Preview Invoice"}
        </button>

        {/* Download Button */}
        <button
          onClick={() => handleInvoiceAction(false)}
          disabled={loadingPdf}
          className="flex items-center justify-center gap-2 bg-primary hover:opacity-90 text-white font-semibold py-3.5 px-8 rounded-xl transition-all shadow-lg active:scale-95 disabled:opacity-50"
        >
          <Download className="w-5 h-5" />
          {loadingPdf ? "Processing..." : "Download PDF"}
        </button>
      </div>
    </div>
  );
}
