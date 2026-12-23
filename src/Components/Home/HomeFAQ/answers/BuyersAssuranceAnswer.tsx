import PreFetchLink from "@/Components/ReuseableComponent/CustomUIComponent/PreFetchLink";
import { blueLinkClass } from "@/Components/Home/HomeFAQ/homeFAQ.data";
import { nodeOf } from "@/lib/render";
import type { HomeCustomerQuote } from "@/types/content";

interface BuyersAssuranceAnswerProps {
  customerQuote: HomeCustomerQuote | null | undefined;
}

export default function BuyersAssuranceAnswer({ customerQuote }: BuyersAssuranceAnswerProps) {
  return (
    <p>
      Total peace of mind should be standard with every tech investment, not an afterthought. At{" "}
      <PreFetchLink href="/" className={blueLinkClass}>
        TEKZO
      </PreFetchLink>
      , our Buyer’s Assurance is built on an <span className="font-bold">unwavering commitment</span> to your absolute trust and satisfaction, ensuring that buying premium electronics is entirely{" "}
      <span className="font-bold">risk-free</span>, <span className="font-bold">transparent</span>, and <span className="font-bold">rewarding</span>. Every step of your journey with us—from
      browsing our verified inventory to unboxing your device—is safeguarded by rigorous quality checks, official warranties, and dedicated customer support. Whether you choose to order online or
      visit our retail location, we stand behind every product we sell with <span className="font-bold">secure nationwide delivery</span>, <span className="font-bold">tamper-proof packaging</span>
      , and <span className="font-bold">flexible payment</span> solutions designed to put you first. Experience a new standard of retail reliability with{" "}
      <PreFetchLink href="/" className={blueLinkClass}>
        TEKZO
      </PreFetchLink>
      , where your investment is always fully protected.
      {customerQuote && (
        <>
          {" "}
          As customer <cite className="not-italic font-bold">{nodeOf(customerQuote.author)}</cite> wrote in a {nodeOf(customerQuote.rating)}/5 review of the{" "}
          <PreFetchLink href={`/product/${customerQuote.productSlug}`} className={blueLinkClass}>
            {nodeOf(customerQuote.productName)}
          </PreFetchLink>
          : <q className="italic">{customerQuote.text}</q>
        </>
      )}
    </p>
  );
}
