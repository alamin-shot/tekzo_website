import type { PricingCardProps } from "@/types/props/product";

export const CardWrapper = ({ children, active, disabled, className = "" }: PricingCardProps) => {
  const baseStyles =
    "relative flex flex-col items-center justify-center rounded-xl lg:rounded-[20px] transition-all w-full min-h-[58px] sm:min-h-[64px] lg:min-h-[76px] 2xl:min-h-[96px] py-2 sm:py-2.5 lg:py-3.5 2xl:py-6";
  const stateStyles = active && !disabled ? "bg-secondary border-transparent text-white [&_*]:text-white shadow-md" : "bg-[#e4ecea] border-slate-300 text-slate-700";
  const disabledStyles = disabled ? "cursor-not-allowed opacity-50" : "cursor-default opacity-100";

  return (
    <div className={`${baseStyles} ${stateStyles} ${disabledStyles} ${className}`}>
      {/* Border effect: Glow or Ring effect shown only when active */}
      {active && !disabled && <div className="absolute inset-[-2px] -z-10 rounded-xl lg:rounded-[22px] bg-secondary opacity-40 blur-[4px]" />}

      <div className="flex items-center gap-2 z-10">{children}</div>
    </div>
  );
};
