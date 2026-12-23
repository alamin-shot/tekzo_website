import type { FAQCardProps } from "@/types/props/content";
import { fieldsOf } from "@/lib/json";
import { HelpCircle } from "lucide-react";
import { nodeOf } from "@/lib/render";
import { formatHtml } from "@/helpers/formatHtml";

export function FAQCard({ faq: entry, index, lang }: FAQCardProps) {
  // `faq.question` throws for a null entry, as before
  const faq = fieldsOf(entry);
  const isTeal = lang === "en";
  const config = isTeal
    ? {
        iconBg: "bg-teal-100/45",
        iconColor: "text-teal-600",
        border: "border-teal-500",
      }
    : {
        iconBg: "bg-orange-100/45",
        iconColor: "text-primary",
        border: "border-orange-400",
      };

  return (
    <div
      className={`relative bg-[#fbf9ff] rounded-2xl border-2 transition-all duration-300 overflow-hidden shadow-sm hover:shadow-md h-full flex flex-col ${config.border}`}
    >
      <div className="p-3 lg:p-5 flex flex-col flex-1">
        <div className="flex items-start gap-3">
          <div
            className={`w-9 h-9 rounded-full flex items-center justify-center shrink-0 ${config.iconBg}`}
          >
            <HelpCircle className={`w-5 h-5 ${config.iconColor}`} />
          </div>
          <p className="text-sm lg:text-base font-semibold bg-linear-to-r from-[#18ac8f] via-[#6baa0b] to-[#e96c27] bg-clip-text text-transparent leading-snug flex-1 min-w-0">
            {nodeOf(faq.question)}
          </p>
        </div>
        <div className="h-px bg-gray-200 my-2 lg:my-4 ml-12" />
        <div
          className="text-sm text-gray-500 leading-relaxed pl-12 pb-1 prose prose-sm max-w-none flex-1 rendered-html"
          dangerouslySetInnerHTML={{ __html: formatHtml(faq.answer) }}
        />
      </div>
    </div>
  );
}
