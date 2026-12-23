import type { useClaimWarranty } from "@/Components/Claim/ClaimWarranty/hooks/useClaimWarranty";

interface ImeiSLNumberFormProps {
  claimWarranty: ReturnType<typeof useClaimWarranty>;
}

export default function ImeiSLNumberForm({ claimWarranty }: ImeiSLNumberFormProps) {
  const {
    handleSubmit, imeiOrSl, setImeiOrSl, claimReason, setClaimReason, handleReset,
    isSubmitting,
  } = claimWarranty;

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      {/* IMEI / SL Number Input */}
      <div>
        <label
          htmlFor="imeiOrSl"
          className="block text-sm font-medium text-gray-700 mb-2"
        >
          IMEI / SL Number
        </label>
        <input
          type="text"
          id="imeiOrSl"
          required
          value={imeiOrSl}
          onChange={(e) => setImeiOrSl(e.target.value)}
          placeholder="Enter your product's IMEI/SL number"
          className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-secondary focus:bg-white focus:border-transparent transition-all"
        />
      </div>

      {/* Reason of Claim Textbox */}
      <div>
        <label
          htmlFor="claimReason"
          className="block text-sm font-medium text-gray-700 mb-2"
        >
          Reason of Claim
        </label>
        <textarea
          id="claimReason"
          required
          rows={4}
          value={claimReason}
          onChange={(e) => setClaimReason(e.target.value)}
          placeholder="Please describe the issue or reason for claiming warranty..."
          className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-secondary focus:bg-white focus:border-transparent transition-all resize-none"
        />
      </div>

      {/* Action Buttons */}
      <div className="flex sm:flex-row flex-col-reverse gap-3 pt-4 sm:justify-end">
        <button
          type="button"
          onClick={handleReset}
          className="w-full sm:w-auto px-6 py-3 bg-white text-gray-700 font-medium rounded-xl border border-gray-200 hover:bg-gray-50 transition-all text-sm"
        >
          Reset
        </button>
        <button
          type="submit"
          disabled={isSubmitting}
          className="w-full sm:w-auto px-8 py-3 bg-secondary text-white font-medium rounded-xl active:scale-[0.99] transition-all text-sm shadow-sm disabled:opacity-60 disabled:cursor-not-allowed"
        >
          {isSubmitting ? "Verifying..." : "Verify"}
        </button>
      </div>
    </form>
  );
}
