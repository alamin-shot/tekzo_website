import { useState } from "react";

export function useOrderTrackingState() {
  const [trackingId, setTrackingId] = useState("");
  const [order, setOrder] = useState<unknown>(null);
  const [activeStep, setActiveStep] = useState<string | null>(null);
  const [rawStatus, setRawStatus] = useState<unknown>("");
  const [error, setError] = useState<unknown>("");
  const [loading, setLoading] = useState(false);

  return {
    setError, setOrder, setActiveStep, setRawStatus, trackingId, setLoading, activeStep,
    order, setTrackingId, loading, error, rawStatus,
  };
}
