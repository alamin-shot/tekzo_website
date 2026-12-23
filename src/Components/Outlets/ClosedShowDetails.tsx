import { str, nodeOf } from "@/lib/render";
import Image from "next/image";
import { mediaSrc } from "@/helpers/media";
import { MapPin } from "lucide-react";
import { formatOutletTime } from "@/helpers/outletFormat";
import { capitalize } from "@/helpers/outletFormat";
import Link from "next/link";
import type { JsonRecord } from "@/types/json";

interface ClosedShowDetailsProps {
  outlet: JsonRecord;
}

export default function ClosedShowDetails({ outlet }: ClosedShowDetailsProps) {
  return (
    <div
      className="group flex flex-col bg-dark/70 p-3 lg:p-4 rounded-4xl"
    >
      {/* Image */}
      <div className="relative h-72 w-full overflow-hidden rounded-3xl bg-zinc-100 mb-8 shadow-sm">
        {outlet.image ? (
          <Image
            src={mediaSrc(outlet.image)}
            alt={str(outlet.name) ?? ""}
            fill
            className="object-cover transition-transform duration-1000 ease-in-out group-hover:scale-110"
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          />
        ) : (
          <div className="w-full h-full bg-zinc-200 flex items-center justify-center">
            <MapPin size={40} className="text-zinc-400" />
          </div>
        )}
        <div className="absolute inset-0 bg-linear-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
      </div>

      {/* Info */}
      <div className="flex flex-col grow ">
        <h2 className="text-2xl font-bold tracking-tight mb-6 leading-snug">
          {nodeOf(outlet.name)}
        </h2>

        <div className="space-y-4 mb-10 text-zinc-500 font-medium">
          {/* Address */}
          <div className="flex items-start gap-3">
            <MapPin
              size={18}
              className="text-zinc-300 mt-0.5 shrink-0"
            />
            <span className="text-sm leading-relaxed">
              {nodeOf(outlet.address)}
            </span>
          </div>

          {/* Hours */}
          <div className="flex items-start gap-3 border-l-2 border-zinc-100 pl-4 py-1">
            <div className="flex flex-col gap-1">
              <div className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-zinc-200" />
                <span className="text-sm text-zinc-900 font-bold tracking-tight">
                  {formatOutletTime(outlet.opens)} –{" "}
                  {formatOutletTime(outlet.closes)}
                </span>
              </div>
              <span className="text-[11px] font-extrabold uppercase tracking-widest text-primary pl-3.5">
                {capitalize(outlet.close_day)} Closed
              </span>
            </div>
          </div>
        </div>

        {/* Actions */}
        <div className="flex items-center gap-3 mt-auto">
          <Link
            prefetch={false}
            href={`/outlets/${String(outlet.slug)}`}
            className="flex-1 text-sm font-semibold text-center py-4 rounded-full bg-zinc-900 text-white hover:bg-primary transition-all duration-300 active:scale-[0.98]"
          >
            Show Details
          </Link>
          <a
            href={str(outlet.google_map_url)}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center w-14 h-full rounded-full border border-zinc-300 text-zinc-500 hover:text-primary hover:border-primary transition-all active:scale-[0.98]"
            aria-label="Open in Google Maps"
          >
            <MapPin />
          </a>
        </div>
      </div>
    </div>
  );
}
