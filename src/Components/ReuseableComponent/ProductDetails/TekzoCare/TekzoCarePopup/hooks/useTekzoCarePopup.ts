import { useState, useRef, useCallback, useEffect } from "react";
import { rec, isList, fieldsOf } from "@/lib/json";
import type { CareAmountData, CareSelection } from "@/types/props/product";
import { findOpt } from "@/Components/ReuseableComponent/ProductDetails/TekzoCare/TekzoCarePopup/tekzoCarePopup.helpers";

interface UseTekzoCarePopupParams {
  selectedVariant: unknown;
  careData: unknown;
  onSelectCare: ((care: CareSelection) => void) | undefined;
}

export function useTekzoCarePopup({ selectedVariant, careData, onSelectCare }: UseTekzoCarePopupParams) {
  const [selectedPlanId, setSelectedPlanId] = useState<unknown>(null);
  const variant = rec(selectedVariant);
  const isFirstRender = useRef(true);

  const getAmountData = useCallback(
    (careRaw: unknown): CareAmountData => {
      const care = rec(careRaw);
      if (!careRaw) {
        return { amount: 0, variant_id: null, care_id: null };
      }

      const amounts = care?.amounts;
      if (isList(amounts)) {
        const amountEntry = rec(amounts.find(
          (a) => fieldsOf(a).variant_id === rec(selectedVariant)?.id,
        ));
        return {
          amount: amountEntry?.amount ?? 0,
          variant_id: amountEntry?.variant_id ?? null,
          care_id: amountEntry?.care_id ?? null,
        };
      }

      return {
        amount: typeof amounts === "number" ? amounts : 0,
        variant_id: rec(selectedVariant)?.id ?? null,
        care_id: care?.care_id ?? null,
      };
    },
    [selectedVariant],
  );

  useEffect(() => {
    if (isFirstRender.current) {
      isFirstRender.current = false;
      return;
    }

    if (selectedPlanId) {
      const selectedPlan = findOpt(careData, (plan) => fieldsOf(plan).id === selectedPlanId);
      const amountData = getAmountData(selectedPlan);
      onSelectCare?.({
        planId: rec(selectedPlan)?.id,
        planName: rec(selectedPlan)?.name,
        amount: amountData.amount,
        care_id: amountData.care_id,
      });
    } else {
      onSelectCare?.(null);
    }
  }, [selectedPlanId, careData, selectedVariant, getAmountData, onSelectCare]);

  return { variant, selectedPlanId, getAmountData, setSelectedPlanId };
}
