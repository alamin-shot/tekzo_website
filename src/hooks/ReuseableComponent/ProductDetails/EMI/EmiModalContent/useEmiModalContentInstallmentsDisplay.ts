import { useMemo } from "react";
import type { EmiPlanRow, EmiBankCalc } from "@/types/props/product";

interface UseEmiModalContentInstallmentsDisplayParams {
  selectedBankData: EmiBankCalc | undefined;
}

export function useEmiModalContentInstallmentsDisplay({ selectedBankData }: UseEmiModalContentInstallmentsDisplayParams) {
  // Format installments data for display
  const installmentsDisplay = useMemo(() => {
    if (!selectedBankData || !selectedBankData.installments) {
      return [];
    }
    return selectedBankData.installments.map((plan): EmiPlanRow => ({
      month: plan.months,
      emi: plan.monthly_emi.toFixed(2),
      rate: plan.charge_percent.toFixed(2),
      cost: plan.effective_cost.toFixed(2),
    }));
  }, [selectedBankData]);

  return { installmentsDisplay };
}
