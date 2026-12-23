import { rec } from "@/lib/json";
import { useState, type FormEvent } from "react";
import type { ClaimStatus } from "@/types/props/content";
import clientFetchAPI from "@/utils/clientFetchAPI";

interface UseClaimWarrantyParams {
  seo: unknown;
}

export function useClaimWarranty({ seo }: UseClaimWarrantyParams) {
  const seoData = rec(seo);
  const [imeiOrSl, setImeiOrSl] = useState("");
  const [claimReason, setClaimReason] = useState("");
  const [verificationStatus, setVerificationStatus] = useState<ClaimStatus>(null); // 'success' | 'unsuccess' | null
  // holds the raw API / error message
  const [resultMessage, setResultMessage] = useState<unknown>("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      const response = await clientFetchAPI(
        "/customer/warranty-claims",
        "POST",
        {
          serial_number: imeiOrSl.trim(),
          reason: claimReason,
        },
      );

      setResultMessage(
        rec(response)?.message ||
          "Your warranty claim has been submitted successfully.",
      );
      setVerificationStatus("success");
    } catch (err) {
      setResultMessage(
        rec(err)?.message || "Verification failed. Please try again.",
      );
      setVerificationStatus("unsuccess");
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleReset = () => {
    setImeiOrSl("");
    setClaimReason("");
    setVerificationStatus(null);
    setResultMessage("");
  };

  return {
    seoData, verificationStatus, resultMessage, handleReset, setVerificationStatus,
    handleSubmit, imeiOrSl, setImeiOrSl, claimReason, setClaimReason, isSubmitting,
  };
}
