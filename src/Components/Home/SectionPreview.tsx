import PreFetchLink from "@/Components/ReuseableComponent/CustomUIComponent/PreFetchLink";
import type { SectionPreviewProps } from "@/types/components/Home/sectionPreview.types";

/**
 * What a slider will show, as plain links. It is in the page from the start, for
 * search engines and slow connections; the slider takes its place just before
 * the visitor scrolls to it.
 */
export default function SectionPreview({ items, className = "" }: SectionPreviewProps) {
  if (items.length === 0) return null;
  return (
    <ul className={`grid content-start grid-cols-2 gap-3 text-sm lg:grid-cols-3 ${className}`}>
      {items.map((item) => (
        <li key={item.href}>
          <PreFetchLink href={item.href} prefetch={false} className="font-semibold text-gray-900 hover:text-secondary">{item.name}</PreFetchLink>
          {item.details ? <span className="block text-gray-600">{item.details}</span> : null}
        </li>
      ))}
    </ul>
  );
}
