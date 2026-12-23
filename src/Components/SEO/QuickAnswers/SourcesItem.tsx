import { nodeOf } from "@/lib/render";
import type { QuickAnswerQuote, QuickAnswerSource } from "@/types/seo";

interface SourcesItemProps {
  quote: QuickAnswerQuote | null | undefined;
  sources: QuickAnswerSource[];
}

export default function SourcesItem({ quote, sources }: SourcesItemProps) {
  return (
    <>
      {quote?.text && quote?.author ? (
        <figure className="mt-5 lg:mt-7 rounded-xl lg:rounded-2xl bg-white p-4 lg:p-5 border-l-4 border-secondary">
          <blockquote className="text-sm md:text-base text-gray-800 italic leading-relaxed">
            <p>&ldquo;{quote.text}&rdquo;</p>
          </blockquote>
          <figcaption className="mt-2 text-xs md:text-sm text-gray-600">
            — <cite className="not-italic font-semibold text-gray-800">{nodeOf(quote.author)}</cite>
            {quote.context ? `, ${quote.context}` : ""}
          </figcaption>
        </figure>
      ) : (
        nodeOf(quote?.text && quote?.author)
      )}

      {sources.length > 0 && (
        <p className="mt-4 lg:mt-6 text-xs md:text-sm text-gray-600">
          Sources:{" "}
          {sources.map((s, idx) => (
            <span key={s.url}>
              {idx > 0 && " · "}
              <a href={s.url} target="_blank" rel="noopener" className="text-primary font-medium hover:underline">
                {s.label}
              </a>
            </span>
          ))}
        </p>
      )}
    </>
  );
}
