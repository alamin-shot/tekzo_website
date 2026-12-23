import { useState } from "react";
import { rec } from "@/lib/json";

interface UseEMIParams {
  product: unknown;
  productDetails: unknown;
  disabled: boolean | undefined;
  from: string | undefined;
}

export function useEMI({ product, productDetails, disabled, from }: UseEMIParams) {
  const [isOpen, setIsOpen] = useState(false);
  const [hasOpenedEmi, setHasOpenedEmi] = useState(false);

  const price = Number(
    rec(product)?.final_price ||
    rec(product)?.regular_price ||
    rec(productDetails)?.final_price ||
    rec(productDetails)?.regular_price ||
    0
  );

  const isEmiDisabled = typeof disabled === "boolean" ? disabled : price < 5000;

  const handleOpen = () => {
    if (isEmiDisabled) return;
    if (!hasOpenedEmi) {
      setHasOpenedEmi(true);
    }
    setIsOpen(true);
  };

  const emiItem = {
    id: "emi-available",
    label: isEmiDisabled ? "EMI Plans" : "Details",
    value: isEmiDisabled ? "Unavailable" : "",
    iconSrc: "/product-details/emi.svg",
    isEmi: true,
  };

  const defaultClasses = isEmiDisabled
    ? `${from === "bottom" ? "aspect-auto" : "aspect-4/3"} flex-1 bg-slate-100 lg:bg-[#e4ecea]/70 flex flex-col justify-center items-center gap-1 2xl:gap-3 rounded-2xl 2xl:rounded-2xl cursor-not-allowed opacity-60 border border-slate-200/60`
    : `${from === "bottom" ? "aspect-auto" : "aspect-4/3"} flex-1 bg-white lg:bg-[#e4ecea] flex flex-col justify-center items-center gap-1 2xl:gap-3 rounded-2xl 2xl:rounded-2xl transition-hover duration-300 hover:shadow-md cursor-pointer`;

  return { emiItem, handleOpen, isEmiDisabled, defaultClasses, hasOpenedEmi, isOpen, setIsOpen };
}
