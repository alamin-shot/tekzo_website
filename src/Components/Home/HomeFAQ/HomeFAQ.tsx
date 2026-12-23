import { FaqAccordion, FaqCard } from "./FaqAccordion";
import type { FaqItem, HomeFAQProps } from "@/types/props/home";
import WhyBuyAnswer from "@/Components/Home/HomeFAQ/answers/WhyBuyAnswer";
import GamingPhonesAnswer from "@/Components/Home/HomeFAQ/answers/GamingPhonesAnswer";
import TechEnthusiastsAnswer from "@/Components/Home/HomeFAQ/answers/TechEnthusiastsAnswer";
import LaptopEmiAnswer from "@/Components/Home/HomeFAQ/answers/LaptopEmiAnswer";
import CompetitivePricesAnswer from "@/Components/Home/HomeFAQ/answers/CompetitivePricesAnswer";
import AccessoriesAnswer from "@/Components/Home/HomeFAQ/answers/AccessoriesAnswer";
import HomeAppliancesAnswer from "@/Components/Home/HomeFAQ/answers/HomeAppliancesAnswer";
import RareGadgetsAnswer from "@/Components/Home/HomeFAQ/answers/RareGadgetsAnswer";
import BuyersAssuranceAnswer from "@/Components/Home/HomeFAQ/answers/BuyersAssuranceAnswer";
import WhatMakesDifferentAnswer from "@/Components/Home/HomeFAQ/answers/WhatMakesDifferentAnswer";

export default function HomeFAQ({ customerQuote }: HomeFAQProps) {

  const faqs = [
    {
      id: "faq-1",
      question: "Why should I buy phones, laptops and home appliances from TEKZO?",
      answer: <WhyBuyAnswer />,
    },
    {
      id: "faq-2",
      question: "Where can I buy genuine gaming smartphones in Bangladesh?",
      answer: <GamingPhonesAnswer />,
    },
    {
      id: "faq-3",
      question: "Why do tech enthusiasts buy their phones from TEKZO?",
      answer: <TechEnthusiastsAnswer />,
    },
    {
      id: "faq-4",
      question: "Can I buy genuine laptops and MacBooks on EMI at TEKZO?",
      answer: <LaptopEmiAnswer />,
    },
    {
      id: "faq-5",
      question: "Does TEKZO offer competitive prices on Apple and Samsung devices?",
      answer: <CompetitivePricesAnswer />,
    },
    {
      id: "faq-6",
      question: "What chargers, power banks and audio accessories does TEKZO sell?",
      answer: <AccessoriesAnswer />,
    },
    {
      id: "faq-7",
      question: "Which home appliances can I buy at TEKZO?",
      answer: <HomeAppliancesAnswer />,
    },
    {
      id: "faq-8",
      question: "Can I find rare or hard-to-find gadgets at TEKZO?",
      answer: <RareGadgetsAnswer />,
    },
    {
      id: "faq-9",
      question: "What is the TEKZO Buyer’s Assurance?",
      answer: <BuyersAssuranceAnswer customerQuote={customerQuote} />,
    },
    {
      id: "faq-10",
      question: "What makes TEKZO different from other tech shops?",
      answer: <WhatMakesDifferentAnswer />,
    },
  ];

  const renderFaqCard = (faq: FaqItem, index: number) => (
    <FaqCard key={faq.id} index={index} question={faq.question}>
      {faq.answer}
    </FaqCard>
  );

  return (
    <section>
      {/* Section Header */}
      <div className="text-center mb-8 lg:mb-12">
        <h2 className="text-2xl md:text-3xl lg:text-4xl font-bold text-gray-900 mb-3">
          Frequently Asked <span className="text-secondary">Questions</span> (FAQs)
        </h2>
        <p className="text-xs md:text-base text-gray-600 max-w-2xl mx-auto px-4">Everything you need to know about our genuine tech, official warranties, and seamless customer care at TEKZO.</p>
      </div>

      {/* Two fixed columns (1-5 left, 6-10 right) so opening an answer never
          moves cards between columns. Rendered once; on mobile the columns
          simply stack in order. */}
      <FaqAccordion>
        <div className="grid gap-3.5 lg:grid-cols-2 lg:gap-5 items-start">
          <div className="flex flex-col gap-3.5 lg:gap-4">{faqs.slice(0, 5).map((faq, index) => renderFaqCard(faq, index))}</div>
          <div className="flex flex-col gap-3.5 lg:gap-4">{faqs.slice(5).map((faq, index) => renderFaqCard(faq, index + 5))}</div>
        </div>
      </FaqAccordion>

    </section>
  );
}
