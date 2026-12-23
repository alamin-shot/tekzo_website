import { rec, isList, fieldsOf, findList } from "@/lib/json";
import { useCallback, useEffect } from "react";
import type { CareAmountData, CareSelection } from "@/types/props/product";

interface UseTekzoCareCardParams {
  selectedCareRaw: unknown;
  selectedVariant: unknown;
  careData: unknown;
  onCareSelect: ((care: CareSelection) => void) | undefined;
}

export function useTekzoCareCard({ selectedCareRaw, selectedVariant, careData, onCareSelect }: UseTekzoCareCardParams) {
  const selectedCare = rec(selectedCareRaw);
  const getAmountData = useCallback(
    (careRaw: unknown): CareAmountData => {
      const care = rec(careRaw);
      if (!careRaw) {
        return { amount: 0, variant_id: null, care_id: null };
      }

      const amounts = care?.amounts;
      if (isList(amounts)) {
        const amountEntry = amounts.find((a) => fieldsOf(a).variant_id === rec(selectedVariant)?.id);
        const fallbackEntry = amounts[0];
        const entry = rec(amountEntry || fallbackEntry);
        return {
          amount: entry?.amount ?? 0,
          variant_id: entry?.variant_id ?? null,
          care_id: entry?.care_id ?? care?.id ?? null,
        };
      }

      return {
        amount: typeof amounts === "number" ? amounts : 0,
        variant_id: rec(selectedVariant)?.id ?? null,
        care_id: care?.care_id ?? care?.id ?? null,
      };
    },
    [selectedVariant],
  );

  // Sync selected care's amount when selectedVariant changes
  useEffect(() => {
    if (!selectedCare?.planId || !careData) return;

    const currentPlan = findList(careData, (p) => fieldsOf(p).id === selectedCare.planId);
    if (currentPlan) {
      const amountData = getAmountData(currentPlan);
      if (amountData.amount !== selectedCare.amount || amountData.care_id !== selectedCare.care_id) {
        onCareSelect?.({
          planId: fieldsOf(currentPlan).id,
          planName: fieldsOf(currentPlan).name,
          amount: amountData.amount,
          care_id: amountData.care_id,
        });
      }
    }
  }, [selectedVariant, careData, getAmountData, onCareSelect, selectedCare]);

  const isCareAvailable = isList(careData) && careData.length > 0;

  return { isCareAvailable, selectedCare, getAmountData };
}
