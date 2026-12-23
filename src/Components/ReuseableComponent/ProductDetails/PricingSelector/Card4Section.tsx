import { Minus, Plus } from "lucide-react";

interface Card4SectionProps {
  isUpcoming: boolean;
  decrement: () => void;
  quantity: number;
  increment: () => void;
}

export default function Card4Section({ isUpcoming, decrement, quantity, increment }: Card4SectionProps) {
  return (
    <div className={`flex flex-col items-center justify-center rounded-xl lg:rounded-[20px] transition-all w-full min-h-[58px] sm:min-h-[64px] lg:min-h-[76px] 2xl:min-h-[96px] py-2 sm:py-2.5 lg:py-3.5 2xl:py-6 bg-[#e4ecea] text-slate-700 ${isUpcoming ? "col-span-2" : ""}`}>
      <div className="flex flex-col items-center justify-center z-10">
        <div className="flex items-center gap-3 2xl:gap-4">
          <button
            type="button"
            onClick={decrement}
            className="w-5 h-5 sm:w-6 sm:h-6 2xl:w-7 2xl:h-7 rounded-full bg-white hover:bg-slate-200 text-gray-700 hover:text-black shadow-2xs flex items-center justify-center transition-all active:scale-90 cursor-pointer select-none"
            aria-label="Decrease quantity"
          >
            <Minus className="w-3 h-3 sm:w-3.5 sm:h-3.5 2xl:w-4 2xl:h-4 stroke-[2.5]" />
          </button>
          <span className="text-xs whitespace-nowrap 2xl:text-base font-bold text-secondary min-w-[20px] text-center select-none">{quantity}</span>
          <button
            type="button"
            onClick={increment}
            className="w-5 h-5 sm:w-6 sm:h-6 2xl:w-7 2xl:h-7 rounded-full bg-white hover:bg-slate-200 text-gray-700 hover:text-black shadow-2xs flex items-center justify-center transition-all active:scale-90 cursor-pointer select-none"
            aria-label="Increase quantity"
          >
            <Plus className="w-3.5 h-3.5 sm:w-3.5 sm:h-3.5 2xl:w-4 2xl:h-4 stroke-[2.5]" />
          </button>
        </div>
        <span className="text-[10px] text-gray-500 leading-tight mt-0.5 select-none font-medium">Quantity</span>
      </div>
    </div>
  );
}
