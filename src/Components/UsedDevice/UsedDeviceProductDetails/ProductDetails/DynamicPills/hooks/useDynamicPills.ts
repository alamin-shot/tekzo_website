import { rec } from "@/lib/json";
import { useState } from "react";

interface UseDynamicPillsParams {
  productDetails: unknown;
}

export function useDynamicPills({ productDetails }: UseDynamicPillsParams) {
  const pd = rec(productDetails);
  const [activeTab, setActiveTab] = useState("specifications");

  const tabs = [
    { id: "specifications", label: "Specifications" },
    { id: "description", label: "Description" },
    { id: "reviews", label: "Reviews" },
    { id: "keyFeatures", label: "Key Features" },
  ];

  return { pd, tabs, activeTab, setActiveTab };
}
