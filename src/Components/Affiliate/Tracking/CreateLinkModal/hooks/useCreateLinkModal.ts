import { useAffiliate } from "@/context/AffiliateContext";
import { useState, useCallback, useEffect } from "react";

interface UseCreateLinkModalParams {
  onClose: () => void;
  isOpen: boolean;
}

export function useCreateLinkModal({ onClose, isOpen }: UseCreateLinkModalParams) {
  const { tracking, profile, copyToClipboard, createTrackingLink, theme } = useAffiliate();
  const isLight = theme === "light";

  const [inputUrl, setInputUrl] = useState("");
  const [generatedLink, setGeneratedLink] = useState("");
  const [isCopied, setIsCopied] = useState(false);
  const [error, setError] = useState("");

  const refCode = tracking?.masterCode || profile?.trackingCode || "AFF-K8X29";

  const handleReset = useCallback(() => {
    setInputUrl("");
    setGeneratedLink("");
    setIsCopied(false);
    setError("");
  }, []);

  const handleClose = useCallback(() => {
    handleReset();
    if (onClose) onClose();
  }, [handleReset, onClose]);

  // Handle escape key
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape" && isOpen) {
        handleClose();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, handleClose]);

  return {
    inputUrl, setError, refCode, setGeneratedLink, setIsCopied, createTrackingLink,
    generatedLink, copyToClipboard, handleClose, isLight, setInputUrl, error, isCopied,
    handleReset,
  };
}
