import type { benefits } from "@/data/Home/WhyChooseTekzo/whyChooseTekzo.data";

interface BenefitCardProps {
  benefit: (typeof benefits)[number];
  /** From lg up: a tall card with everything centred. */
  isLarge?: boolean;
}

/** A row with the icon on the left; `isLarge` only changes it from lg up. */
export default function BenefitCard({ benefit, isLarge = false }: BenefitCardProps) {
  const Icon = benefit.icon;
  return (
    <div className={`flex items-center gap-4 rounded-3xl bg-gradient-to-br ${benefit.gradient} p-5 shadow-xs transition-all duration-300 group hover:shadow-md lg:flex-1 ${isLarge ? "lg:flex-col lg:justify-center lg:gap-0 lg:rounded-[40px] lg:p-8 lg:text-center" : ""}`}>
      <div className={`flex size-12 shrink-0 items-center justify-center rounded-lg ${benefit.iconBg} ${benefit.iconColor} bg-white/80 shadow-sm transition-transform duration-300 group-hover:scale-110 ${isLarge ? "lg:mb-5 lg:size-16 lg:rounded-[40px]" : ""}`}>
        <Icon className={`text-xl ${isLarge ? "lg:text-3xl" : ""}`} />
      </div>
      <div className={`flex-1 ${isLarge ? "lg:flex-none" : ""}`}>
        <h3 className={`mb-1 text-base font-bold text-gray-900 ${isLarge ? "lg:mb-2 lg:text-xl" : ""}`}>{benefit.title}</h3>
        <p className={`text-xs leading-relaxed text-gray-700 md:text-sm ${isLarge ? "lg:text-base" : ""}`}>{benefit.description}</p>
      </div>
    </div>
  );
}
