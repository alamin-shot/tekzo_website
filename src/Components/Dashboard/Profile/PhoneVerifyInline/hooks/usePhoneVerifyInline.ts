import { useState } from "react";
import type { PhoneVerifyStep } from "@/types/props/dashboard";

export function usePhoneVerifyInline() {
  const [step, setStep] = useState<PhoneVerifyStep>("idle");
  const [code, setCode] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  return { setLoading, setError, setStep, code, setCode, step, loading, error };
}
