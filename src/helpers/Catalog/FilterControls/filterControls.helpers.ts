import { controlCls } from "@/data/Catalog/FilterControls/filterControls.data";

export const triggerCls = (active: boolean, open: boolean): string =>
  `${controlCls} flex items-center gap-2 text-left cursor-pointer hover:border-gray-300 ${
    active ? "!border-[#0D7A6F]/40 !bg-[#0D7A6F]/[0.06] text-[#0D7A6F] font-medium" : ""
  } ${open ? "!border-[#0D7A6F] ring-2 ring-[#0D7A6F]/15" : ""}`;

export const optionCls = (active: boolean): string =>
  `w-full flex items-center justify-between gap-3 px-3 py-2.5 rounded-lg text-sm text-left cursor-pointer transition-colors ${
    active ? "text-[#0D7A6F] font-semibold bg-[#0D7A6F]/[0.08]" : "text-gray-700 hover:bg-[#F4F6F8]"
  }`;
