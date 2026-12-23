import { nodeOf } from "@/lib/render";
import ImeiSLNumberForm from "@/Components/Claim/ClaimWarranty/ImeiSLNumberForm";
import type { ClaimStatus } from "@/types/props/content";
import type { useClaimWarranty } from "@/Components/Claim/ClaimWarranty/hooks/useClaimWarranty";

interface FormResultContainerProps {
  claimWarranty: ReturnType<typeof useClaimWarranty>;
  verificationStatus: ClaimStatus;
}

export default function FormResultContainer({ claimWarranty, verificationStatus }: FormResultContainerProps) {
  const { resultMessage, handleReset, setVerificationStatus } = claimWarranty;

  return (
    <div className="bg-white rounded-2xl p-4 md:p-8 border border-gray-100 shadow-sm">
      {verificationStatus === "success" ? (
        /* Success UI */
        <div className="text-center py-6 space-y-4">
          <div className="w-16 h-16 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto">
            <svg
              className="w-8 h-8"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth="2"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M5 13l4 4L19 7"
              />
            </svg>
          </div>

          <h3 className="text-xl font-semibold text-gray-900">
            Warranty Claim Submitted!
          </h3>
          <p className="text-sm text-gray-500">{nodeOf(resultMessage)}</p>

          <div className="pt-4 flex justify-center">
            <button
              type="button"
              onClick={handleReset}
              className="w-full sm:w-auto px-6 py-3 bg-white text-gray-700 font-medium rounded-xl border border-gray-200 hover:bg-gray-50 transition-all text-sm"
            >
              Verify Another
            </button>
          </div>
        </div>
      ) : verificationStatus === "unsuccess" ? (
        /* Unsuccess UI */
        <div className="text-center py-6 space-y-4">
          <div className="w-16 h-16 bg-red-100 text-red-600 rounded-full flex items-center justify-center mx-auto">
            <svg
              className="w-8 h-8"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth="2"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M6 18L18 6M6 6l12 12"
              />
            </svg>
          </div>

          <h3 className="text-xl font-semibold text-gray-900">
            Verification Failed
          </h3>
          <p className="text-sm text-gray-500">{nodeOf(resultMessage)}</p>

          <div className="pt-4 flex justify-center">
            <button
              type="button"
              onClick={() => setVerificationStatus(null)}
              className="w-full sm:w-auto px-8 py-3 bg-secondary text-white font-medium rounded-xl active:scale-[0.99] transition-all text-sm shadow-sm"
            >
              Go Back
            </button>
          </div>
        </div>
      ) : (
        /* Main Form */
        <ImeiSLNumberForm claimWarranty={claimWarranty} />
      )}
    </div>
  );
}
