import PreFetchLink from "@/Components/ReuseableComponent/CustomUIComponent/PreFetchLink";
import Image from "next/image";
import { mediaSrc } from "@/lib/media";
import { str } from "@/lib/render";
import { Minus, Plus, Truck } from "lucide-react";
import type { useStickyBottomBar } from "@/Components/ReuseableComponent/ProductDetails/StickyBottomBar/hooks/useStickyBottomBar";

type QuantityDeliveryRowProps = Pick<ReturnType<typeof useStickyBottomBar>, "setting"> & {
  onDecrement: (() => void) | undefined;
  quantity: number;
  onIncrement: (() => void) | undefined;
};

export default function QuantityDeliveryRow({ setting, onDecrement, quantity, onIncrement }: QuantityDeliveryRowProps) {
  return (
    <div className=" flex items-center justify-between gap-2 pb-1.5 border-b border-slate-200/60 text-[11px]">
      <PreFetchLink prefetch={false} href="/" aria-label="TEKZO Home" className="hidden">
        <Image
          src={mediaSrc(setting?.company_logo || "/nav-logo.png")}
          alt={str(setting?.company_name || "TEKZO") ?? ""}
          width={65}
          height={18}
          className="h-3.5 sm:h-4 w-auto max-w-[60px] sm:max-w-[70px] object-contain"
        />
      </PreFetchLink>

      {/* Quantity with label (moved here from bottom row) */}
      <div className="flex items-center gap-1.5 shrink-0">
        <span className="font-semibold text-slate-800 text-xs">Quantity:</span>
        <div className="inline-flex items-center rounded-full border border-slate-200/90 bg-slate-100/90 p-0.5 shrink-0 shadow-2xs">
          <button
            type="button"
            onClick={onDecrement}
            disabled={quantity <= 1}
            aria-label="Decrease quantity"
            className="w-5.5 h-5.5 rounded-full bg-white text-slate-700 shadow-2xs hover:text-secondary active:scale-90 flex items-center justify-center transition-all disabled:opacity-30 cursor-pointer"
          >
            <Minus className="w-2.5 h-2.5 stroke-[2.2]" />
          </button>
          <span className="w-6 text-center text-xs font-bold text-slate-900 select-none">{quantity}</span>
          <button
            type="button"
            onClick={onIncrement}
            aria-label="Increase quantity"
            className="w-5.5 h-5.5 rounded-full bg-white text-slate-700 shadow-2xs hover:text-secondary active:scale-90 flex items-center justify-center transition-all cursor-pointer"
          >
            <Plus className="w-2.5 h-2.5 stroke-[2.2]" />
          </button>
        </div>
      </div>

      <div className="h-3 w-px bg-slate-200/80 shrink-0" />

      <div className="flex items-center gap-1.5 shrink-0">
        <Truck className="w-3.5 h-3.5 text-slate-800 shrink-0 stroke-[1.75]" />
        <div className="flex items-baseline gap-1">
          <span className="text-primary font-semibold">4h Dhaka</span>
          <span className="text-slate-400">|</span>
          <span className="text-slate-500">1–3d BD</span>
        </div>
      </div>
    </div>
  );
}
