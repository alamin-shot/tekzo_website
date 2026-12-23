import { FiMapPin, FiClock } from "react-icons/fi";
import { nodeOf, str } from "@/lib/render";
import { capitalize } from "@/helpers/outletFormat";
import type { JsonRecord } from "@/types/json";

interface LocationOpenMapsSectionProps {
  outlet: JsonRecord;
  hours: string;
}

export default function LocationOpenMapsSection({ outlet, hours }: LocationOpenMapsSectionProps) {
  return (
    <div className="lg:col-span-4 flex flex-col gap-6">
      {/* Location Card */}
      <div className="bg-white p-6 lg:p-10 h-full rounded-3xl lg:rounded-[40px] shadow-sm border border-gray-100 group hover:border-orange-200 transition-colors relative overflow-hidden">
        <FiMapPin className="absolute -right-12 -top-12 text-black/4 text-[240px] transition-transform duration-1000 group-hover:rotate-30" />
        <div className="flex items-center gap-4 mb-10 text-orange-700">
          <div className="p-4 bg-orange-50 rounded-3xl lg:rounded-[40px] group-hover:bg-orange-700 group-hover:text-white transition-all duration-500">
            <FiMapPin size={24} />
          </div>
          <span className="font-bold uppercase tracking-[0.2em] text-[10px]">
            Location
          </span>
        </div>
        <p className="text-xl lg:text-2xl text-gray-800 font-bold leading-tight tracking-tight mb-2">
          {nodeOf(outlet.address)}
        </p>
        {nodeOf(outlet.google_map_url && (
          <a
            href={str(outlet.google_map_url)}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 text-sm text-primary font-semibold mt-3 hover:underline"
          >
            Open in Maps →
          </a>
        ))}
      </div>

      {/* Hours Card */}
      <div className="bg-[#1D1D1F] text-white p-6 lg:p-10  h-full rounded-3xl lg:rounded-[40px] relative overflow-hidden group">
        <FiClock className="absolute -right-12 -top-12 text-white/4 text-[240px] transition-transform duration-1000 group-hover:rotate-30" />
        <div className="relative z-10">
          <div className="flex items-center gap-4 mb-10 text-orange-400">
            <div className="p-4 bg-white/10 rounded-3xl lg:rounded-[40px]">
              <FiClock size={24} />
            </div>
            <span className="font-bold uppercase tracking-[0.2em] text-[10px]">
              Business Hours
            </span>
          </div>
          <p className="text-3xl lg:text-4xl font-bold tracking-tighter mb-4">
            {hours}
          </p>
          <div className="text-red-600 font-medium italic">
            Closed on {capitalize(outlet.close_day)}
          </div>
        </div>
      </div>
    </div>
  );
}
