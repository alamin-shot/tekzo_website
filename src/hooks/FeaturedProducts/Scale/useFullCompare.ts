import { useState } from "react";
import { useRouter } from "next/navigation";
import { useCompareActions } from "@/context/CompareContext";
import { getProductDetails } from "@/services/storefront/productDetails.service";
import { useShowcaseStore } from "@/stores/showcase.store";
import type { ShowcaseProduct } from "@/types/components/Showcase/showcase.types";

/** Opens the compare page with both products. That page needs their full data, which the list doesn't have. */
export function useFullCompare() {
  const router = useRouter();
  const { clearCompare, addToCompare } = useCompareActions();
  const [isBusy, setIsBusy] = useState(false);

  const compare = async (products: ShowcaseProduct[]) => {
    if (isBusy) return;
    setIsBusy(true);
    try {
      const details = await Promise.all(products.map(({ slug }) => getProductDetails(slug)));
      clearCompare();
      details.forEach(addToCompare);
      router.push("/compare");
    } catch (error) {
      console.error("Full compare error:", error);
      useShowcaseStore.getState().say("We couldn't open the comparison. Please try again.", { tone: "error" });
    } finally {
      setIsBusy(false);
    }
  };

  return { compare, isBusy };
}
