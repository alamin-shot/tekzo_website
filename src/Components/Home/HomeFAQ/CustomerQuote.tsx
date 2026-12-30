import PreFetchLink from "@/Components/ReuseableComponent/CustomUIComponent/PreFetchLink";
import { blueLinkClass } from "@/data/Home/HomeFAQ/homeFAQ.data";
import { nodeOf } from "@/lib/render";
import type { HomeCustomerQuote } from "@/types/content";

/** A real review from the shop, never a made-up one. */
export default function CustomerQuote({ quote }: { quote: HomeCustomerQuote }) {
  return (
    <p className="mt-3">
      Customer <cite className="not-italic font-bold">{nodeOf(quote.author)}</cite> gave the{" "}
      <PreFetchLink href={`/product/${quote.productSlug}`} className={blueLinkClass}>{nodeOf(quote.productName)}</PreFetchLink>{" "}
      {nodeOf(quote.rating)}/5: <q className="italic">{quote.text}</q>
    </p>
  );
}
