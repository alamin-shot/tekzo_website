import { mapList } from "@/lib/json";

interface IndicatorsListProps {
  products: unknown;
  index: number;
}

export default function IndicatorsList({ products, index }: IndicatorsListProps) {
  return (
    <div className="absolute bottom-4 right-15 flex justify-center gap-0.5 z-30">
      {mapList(products, (_, i) => (
        <div
          key={i}
          className={`h-1  rounded-[1px] transition-all duration-300 ${
                i === index ? "w-10 bg-primary" : "w-2 bg-white/60"
              }`}
        />
      ))}
    </div>
  );
}
