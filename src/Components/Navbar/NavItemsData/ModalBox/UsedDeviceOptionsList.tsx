import Link from "next/link";
import type { NavIconItem } from "@/types/nav";

interface UsedDeviceOptionsListProps {
  usedDeviceOptions: NavIconItem[];
  setIsHovered: (value: boolean) => void;
}

export default function UsedDeviceOptionsList({ usedDeviceOptions, setIsHovered }: UsedDeviceOptionsListProps) {
  return (
    <div className="flex flex-wrap items-start justify-start gap-4 sm:gap-6">
      {usedDeviceOptions.map((item, index) => {
        const IconComponent = item.icon;
        return (
          <Link
            prefetch={false}
            key={index}
            href={item.link}
            onClick={() => setIsHovered(false)}
            className="group flex flex-col items-center justify-center w-36 sm:w-40 p-5 rounded-2xl bg-white hover:bg-slate-50 border border-slate-100 hover:border-slate-200/80 shadow-sm hover:shadow-md transition-all duration-300"
          >
            {/* Icon Container with subtle glass effect */}
            <div className="w-16 h-16 sm:w-20 sm:h-20 flex items-center justify-center rounded-xl bg-slate-100/70 group-hover:bg-[#ee8045]/10 text-slate-700 group-hover:text-[#ee8045] group-hover:scale-105 transition-all duration-300">
              <IconComponent className="w-8 h-8 sm:w-10 sm:h-10" strokeWidth={1.5} />
            </div>

            {/* Label */}
            <span className="mt-3 text-sm sm:text-base font-semibold text-slate-800 group-hover:text-[#ee8045] transition-colors duration-300 text-center tracking-tight whitespace-nowrap">
              {item.name}
            </span>
          </Link>
        );
      })}
    </div>
  );
}
