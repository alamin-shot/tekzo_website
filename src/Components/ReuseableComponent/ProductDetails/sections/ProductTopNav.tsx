import type { ProductTopNavProps } from "@/types/props/product";
import { rec, lengthStrict, mapList, fieldsOf } from "@/lib/json";
import { DEFAULT_POLICIES } from "@/Components/ReuseableComponent/ProductDetails/productDetails.data";
import PreFetchLink from "@/Components/ReuseableComponent/CustomUIComponent/PreFetchLink";
import Image from "next/image";
import { mediaSrc } from "@/lib/media";
import { str, keyFrom, nodeOf } from "@/lib/render";
import SidebarFunction from "@/Components/Navbar/NavFunction/SidebarFunction";
import { Menu } from "lucide-react";

export const ProductTopNav = ({ companySetting, policies }: ProductTopNavProps) => {
  const logoSrc = rec(companySetting)?.company_logo || "/nav-logo.png";
  const companyName = rec(companySetting)?.company_name || "TEKZO";
  // `policies.length > 0` (ToNumber of the length)
  const policiesList = policies && Number(lengthStrict(policies)) > 0 ? policies : DEFAULT_POLICIES;

  return (
    <div className="lg:hidden flex items-center justify-between bg-dark rounded-xl px-3 sm:px-3.5 h-11 sm:h-12 border border-gray-200/80 mb-3 shadow-none w-full gap-2 sm:gap-4">
      {/* 1. Logo at top left */}
      <PreFetchLink prefetch={false} href="/" aria-label={`${String(companyName)} Home`} className="flex items-center shrink-0">
        <Image src={mediaSrc(logoSrc)} alt={str(companyName) ?? ""} width={100} height={24} className="h-5 sm:h-5.5 w-auto max-w-[85px] sm:max-w-[95px] object-contain" priority />
      </PreFetchLink>

      {/* 2. Policies - Desktop only with justify-between */}
      <nav aria-label="Policies" className="hidden lg:flex flex-1 min-w-0 overflow-x-auto no-scrollbar scroll-smooth items-center justify-between gap-1 sm:gap-2 px-1 ml-4">
        {mapList(policiesList, (policy, idx) => (
          <PreFetchLink
            key={keyFrom(fieldsOf(policy).type || idx)}
            prefetch={false}
            href={`/policy/${String(fieldsOf(policy).type)}`}
            className="text-xs sm:text-[13px] font-medium text-slate-700 hover:text-primary transition-colors whitespace-nowrap px-1.5 sm:px-2 py-1 rounded-lg hover:bg-black/5 shrink-0"
          >
            {nodeOf(fieldsOf(policy).name)}
          </PreFetchLink>
        ))}
      </nav>

      {/* 3. Menu Button - Mobile only */}
      <div className="flex lg:hidden items-center">
        <SidebarFunction companySetting={companySetting}>
          <button
            type="button"
            aria-label="Open menu"
            className="flex items-center gap-1.5 px-2.5 py-1 sm:px-3 sm:py-1.5 rounded-xl bg-white hover:bg-gray-100 active:scale-95 transition-all text-slate-800 text-xs font-semibold cursor-pointer border border-gray-200/80 select-none shrink-0"
          >
            <Menu className="w-3.5 h-3.5 text-secondary stroke-[2.2]" />
            <span>Menu</span>
          </button>
        </SidebarFunction>
      </div>
    </div>
  );
};
