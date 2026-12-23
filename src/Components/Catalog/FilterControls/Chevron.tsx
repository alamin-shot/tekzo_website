import type { ChevronProps } from "@/types/props/catalogFilter";
import { ChevronDown } from "lucide-react";

export const Chevron = ({ open }: ChevronProps) => (
  <ChevronDown size={15} className={`ml-auto shrink-0 text-gray-400 transition-transform duration-200 ${open ? "rotate-180" : ""}`} />
);
