import type { FAQColumnProps } from "@/types/props/content";
import { mapList } from "@/lib/json";
import { FAQCard } from "@/app/(main)/faq/TekzoFAQ/FAQCard";
import { idKey } from "@/lib/render";

export function FAQColumn({ faqs, lang }: FAQColumnProps) {
  return (
    <div className="flex flex-col gap-4">
      {mapList(faqs, (faq, index) => (
        <FAQCard key={idKey(faq)} faq={faq} index={index} lang={lang} />
      ))}
    </div>
  );
}
