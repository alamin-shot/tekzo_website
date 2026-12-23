import PreFetchLink from "@/Components/ReuseableComponent/CustomUIComponent/PreFetchLink";
import { nodeOf } from "@/lib/render";
import { User, Calendar, ArrowRight } from "lucide-react";
import type { JsonRecord } from "@/types/json";

interface ReadSectionProps {
  href: string;
  p: JsonRecord | undefined;
  formattedDate: unknown;
}

export default function ReadSection({ href, p, formattedDate }: ReadSectionProps) {
  return (
    <div className="flex flex-1 flex-col p-5 sm:p-6 space-y-3">
      <h3 className="text-base sm:text-lg font-extrabold leading-snug text-stone-900 group-hover:text-secondary transition-colors duration-200 line-clamp-2">
        <PreFetchLink href={href}>
          {nodeOf(p?.title)}
        </PreFetchLink>
      </h3>
      {nodeOf(p?.excerpt && (
        <p className="line-clamp-3 text-xs sm:text-sm leading-relaxed text-stone-600 font-medium flex-1">
          {nodeOf(p.excerpt)}
        </p>
      ))}
      <div className="mt-auto pt-4 border-t border-stone-200/60 flex items-center justify-between text-xs text-stone-500 font-medium">
        <div className="flex items-center gap-3">
          {nodeOf(p?.author && (
            <span className="flex items-center gap-1 font-semibold text-stone-700">
              <User className="w-3.5 h-3.5 text-secondary" />
              {nodeOf(p.author)}
            </span>
          ))}
          {nodeOf(formattedDate && (
            <span className="flex items-center gap-1 text-stone-400">
              <Calendar className="w-3.5 h-3.5" />
              {nodeOf(formattedDate)}
            </span>
          ))}
        </div>
        <span className="inline-flex items-center gap-1 text-xs font-bold text-secondary group-hover:text-primary transition-colors">
          Read <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
        </span>
      </div>
    </div>
  );
}
