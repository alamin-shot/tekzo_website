import { useState, type FormEvent } from "react";
import type { CouponClaimMessage } from "@/types/props/dashboard";

export function useCoupons() {
  const [inputCode, setInputCode] = useState("");
  const [claimMsg, setClaimMsg] = useState<CouponClaimMessage | null>(null);

  const handleClaim = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!inputCode.trim()) return;
    setClaimMsg({
      type: "success",
      text: `Coupon "${inputCode.trim().toUpperCase()}" applied to your account!`,
    });
    setInputCode("");
    setTimeout(() => setClaimMsg(null), 4000);
  };

  return { handleClaim, inputCode, setInputCode, claimMsg };
}
