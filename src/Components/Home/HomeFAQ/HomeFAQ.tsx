import { FaqAccordion, FaqCard } from "./FaqAccordion";
import type { HomeFaqEntry, HomeFAQProps } from "@/types/props/home";
import { HOME_FAQS } from "@/data/Home/HomeFAQ/homeFAQ.data";
import CustomerQuote from "@/Components/Home/HomeFAQ/CustomerQuote";
import FaqAnswer from "@/Components/Home/HomeFAQ/FaqAnswer";

export default function HomeFAQ({ customerQuote }: HomeFAQProps) {
  const renderFaqCard = (faq: HomeFaqEntry, index: number) => (
    <FaqCard key={faq.question} index={index} question={faq.question}>
      <FaqAnswer parts={faq.answer} />
      {faq.hasCustomerQuote && customerQuote ? <CustomerQuote quote={customerQuote} /> : null}
    </FaqCard>
  );

  return (
    <section>
      {/* Section Header */}
      <div className="text-center mb-8 lg:mb-12">
        <h2 className="text-2xl md:text-3xl lg:text-4xl font-bold text-gray-900 mb-3">
          Frequently Asked <span className="text-secondary">Questions</span> (FAQs)
        </h2>
        <p className="text-xs md:text-base text-gray-600 max-w-2xl mx-auto px-4">Delivery, payment, warranty, returns and used phones at TEKZO.</p>
      </div>

      {/* Two fixed columns (1-5 left, 6-10 right) so opening an answer never
          moves cards between columns. Rendered once; on mobile the columns
          simply stack in order. */}
      <FaqAccordion>
        <div className="grid gap-3.5 lg:grid-cols-2 lg:gap-5 items-start">
          <div className="flex flex-col gap-3.5 lg:gap-4">{HOME_FAQS.slice(0, 5).map((faq, index) => renderFaqCard(faq, index))}</div>
          <div className="flex flex-col gap-3.5 lg:gap-4">{HOME_FAQS.slice(5).map((faq, index) => renderFaqCard(faq, index + 5))}</div>
        </div>
      </FaqAccordion>
    </section>
  );
}
