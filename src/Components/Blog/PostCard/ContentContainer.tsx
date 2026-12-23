import GradeBadge from "@/Components/Blog/GradeBadge";
import PreFetchLink from "@/Components/ReuseableComponent/CustomUIComponent/PreFetchLink";
import { nodeOf, str } from "@/lib/render";
import { User, Calendar, ArrowRight } from "lucide-react";
import type { JsonRecord } from "@/types/json";

interface ContentContainerProps {
  p: JsonRecord | undefined;
  href: string;
  formattedDate: unknown;
}

export default function ContentContainer({ p, href, formattedDate }: ContentContainerProps) {
  return (
    <div className="lg:col-span-6 flex flex-col justify-center space-y-4 lg:order-1">
      <div className="flex items-center gap-2">
        <GradeBadge category={p?.category} />
      </div>

      <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold tracking-tight text-stone-900 leading-[1.2] group-hover:text-secondary transition-colors duration-300">
        <PreFetchLink href={href}>
          {nodeOf(p?.title)}
        </PreFetchLink>
      </h2>

      {nodeOf(p?.excerpt && (
        <p className="text-stone-600 text-sm sm:text-base leading-relaxed line-clamp-3 font-medium">
          {nodeOf(p.excerpt)}
        </p>
      ))}

      {/* Meta Footer */}
      <div className="pt-2 flex flex-wrap items-center gap-4 text-xs font-semibold text-stone-500">
        {nodeOf(p?.author && (
          <div className="flex items-center gap-1.5 text-stone-700">
            <User className="w-4 h-4 text-secondary" />
            <span>{nodeOf(p.author)}</span>
          </div>
        ))}
        {nodeOf(formattedDate && (
          <div className="flex items-center gap-1.5 text-stone-500">
            <Calendar className="w-4 h-4 text-stone-400" />
            <time dateTime={str(p?.date)}>{nodeOf(formattedDate)}</time>
          </div>
        ))}
      </div>

      {/* Action CTA */}
      <div className="pt-3">
        <PreFetchLink
          href={href}
          className="inline-flex items-center gap-2 rounded-xl bg-secondary hover:bg-secondary/90 px-6 py-3 text-xs sm:text-sm font-bold uppercase tracking-wider text-white shadow-md shadow-secondary/20 transition-all duration-300 hover:-translate-y-0.5"
        >
          <span>Read Full Story</span>
          <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
        </PreFetchLink>
      </div>
    </div>
  );
}
