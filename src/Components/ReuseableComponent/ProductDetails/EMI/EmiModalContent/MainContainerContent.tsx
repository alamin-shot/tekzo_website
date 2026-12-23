import { TbHomeDollar } from "react-icons/tb";
import DesktopViewField from "@/Components/ReuseableComponent/ProductDetails/EMI/EmiModalContent/DesktopViewField";
import { nodeOf } from "@/lib/render";
import { AiOutlineTag } from "react-icons/ai";
import PlanCardLayoutsList from "@/Components/ReuseableComponent/ProductDetails/EMI/EmiModalContent/PlanCardLayoutsList";
import type { useEmiModalContent } from "@/Components/ReuseableComponent/ProductDetails/EMI/EmiModalContent/hooks/useEmiModalContent";

interface MainContainerContentProps {
  emiModalContent: ReturnType<typeof useEmiModalContent>;
}

export default function MainContainerContent({ emiModalContent }: MainContainerContentProps) {
  const {
    error, setIsMobileDropdownOpen, selectedBank, customAmount, setCustomAmount,
    defaultPrice, loading, installmentsDisplay,
  } = emiModalContent;

  return (
    <div className="flex flex-col md:grid md:grid-cols-2 gap-2 lg:gap-6 md:gap-8 md:items-stretch">
      {/* LEFT SECTION: BANK SELECTION */}
      <div className="flex flex-col h-full">
        {/* Label */}
        <div className="flex items-center gap-2 text-gray-500 font-medium mb-3 lg:mt-1.5">
          <TbHomeDollar className="text-xl" />
          <span className="text-base md:text-lg">Bank Name</span>
        </div>

        {/* DESKTOP VIEW: Left list panel */}
        <DesktopViewField emiModalContent={emiModalContent} error={error} />

        {/* MOBILE VIEW: Clickable Field Select Box */}
        <div className="md:hidden">
          <button
            onClick={() => setIsMobileDropdownOpen(true)}
            className="w-full bg-[#F3F4F6] text-gray-400 text-left px-4 py-3.5 rounded-xl flex justify-between items-center text-sm"
          >
            <span className="text-gray-700">
              {nodeOf(selectedBank || "select a bank")}
            </span>
            <svg
              className="w-4 h-4 text-gray-400"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M19 9l-7 7-7-7"
              />
            </svg>
          </button>
        </div>
      </div>

      {/* RIGHT SECTION: CALCULATED PRICING TABULAR LAYOUT */}
      <div className="flex flex-col w-full">
        {/* Header Row */}
        <div className="flex justify-between items-center gap-3 md:gap-2 mb-4 lg:mb-2">
          <div className="flex items-center gap-2 text-gray-500 font-medium shrink-0">
            <AiOutlineTag className="text-xl" />
            <span className="text-base md:text-lg whitespace-nowrap">
              Amount
            </span>
          </div>
          {/* Editable amount input */}
          <div className="border border-gray-300 rounded-xl px-3 py-1 flex items-center bg-white gap-1.5 w-44">
            <input
              type="number"
              min={1}
              value={customAmount}
              onChange={(e) => setCustomAmount(e.target.value)}
              placeholder={String(defaultPrice)}
              className="font-semibold text-gray-800 text-base md:text-lg w-full outline-none bg-transparent [appearance:textfield] [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none"
            />
            <span className="text-xl font-light text-gray-900 shrink-0">৳</span>
          </div>
        </div>

        {/* PLAN CARD LAYOUTS */}
        <PlanCardLayoutsList
          loading={loading}
          error={error}
          installmentsDisplay={installmentsDisplay}
        />
      </div>
    </div>
  );
}
