import {
  useState,
  useId,
  useEffect,
  type FormEvent,
} from "react";
import { useBodyScrollLock } from "@/hooks/useBodyScrollLock";
import {
  MIN,
  MAX,
} from "@/Components/Dashboard/Overview/devices/ClaimWarrantyModal/claimWarrantyModal.data";
import clientFetchAPI from "@/utils/clientFetchAPI";
import { fieldErrorOf, apiErrorMessage } from "@/lib/http/apiErrorMessage";

interface UseClaimWarrantyModalParams {
  onClose: () => void;
  serial: string;
  onSubmitted: () => void;
}

export function useClaimWarrantyModal({ onClose, serial, onSubmitted }: UseClaimWarrantyModalParams) {
  const [reason, setReason] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const titleId = useId();
  const fieldId = useId();

  useBodyScrollLock(true);

  useEffect(() => {
    const onKey = (e: KeyboardEvent): void => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [onClose]);

  const handleSubmit = async (e: FormEvent<HTMLFormElement>): Promise<void> => {
    e.preventDefault();
    const text = reason.trim();
    if (text.length < MIN) {
      setError(`Please describe the problem (at least ${MIN} characters).`);
      return;
    }
    if (text.length > MAX) {
      setError(`Please keep it under ${MAX} characters.`);
      return;
    }
    setSubmitting(true);
    setError(null);
    try {
      await clientFetchAPI("/customer/warranty-claims", "POST", { serial_number: serial, reason: text });
      onSubmitted();
    } catch (err) {
      setError(fieldErrorOf(err, "reason") ?? fieldErrorOf(err, "serial_number") ?? apiErrorMessage(err, "Could not submit the claim. Please try again."));
    } finally {
      setSubmitting(false);
    }
  };

  return { reason, setReason, error, titleId, handleSubmit, fieldId, submitting };
}
