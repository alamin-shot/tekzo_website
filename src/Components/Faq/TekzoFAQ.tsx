import Title from "@/Components/ReuseableComponent/Title";
import type { TekzoFAQProps } from "@/types/props/content";
import { fieldsOf, filterList, lengthStrict } from "@/lib/json";
import { FAQCard } from "@/Components/Faq/TekzoFAQ/FAQCard";

export default function TekzoFAQ({ faqs = [] }: TekzoFAQProps) {
  // `f.lang` threw for a null entry; fieldsOf keeps that
  const enFaqs = filterList(faqs, (f) => fieldsOf(f).lang === "en");
  const bnFaqs = filterList(faqs, (f) => fieldsOf(f).lang === "bn");

  // Pair up FAQs for equal height rows
  const maxLength = Math.max(enFaqs.length, bnFaqs.length);
  const faqPairs = Array.from({ length: maxLength }, (_, i) => ({
    en: enFaqs[i] || null,
    bn: bnFaqs[i] || null,
  }));

  return (
    <section className="pt-5 lg:pt-10 ">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-6 lg:mb-12">
          <div className="flex justify-center mb-2">
            <Title>Frequently Asked Questions</Title>
          </div>
          <p className="text-gray-500 text-xs lg:text-sm max-w-md mx-auto">
            Everything you need to know about TEKZO — in English and Bangla.
          </p>
        </div>

        {lengthStrict(faqs) === 0 ? (
          <p className="text-center text-gray-400 py-16">No FAQs available.</p>
        ) : (
          <div className="flex flex-col gap-4 lg:gap-6">
            {faqPairs.map((pair, index) => (
              <div
                key={index}
                className="grid grid-cols-1 lg:grid-cols-2 gap-4 lg:gap-6"
              >
                {pair.en ? (
                  <FAQCard faq={pair.en} index={index} lang="en" />
                ) : (
                  <div className="hidden lg:block" />
                )}
                {pair.bn ? (
                  <FAQCard faq={pair.bn} index={index} lang="bn" />
                ) : (
                  <div className="hidden lg:block" />
                )}
              </div>
            ))}
          </div>
        )}

        <p className="text-center text-xs text-gray-400 mt-10">
          Still have questions?{" "}
          <a
            href="mailto:support@tekzo.com.bd?subject=FAQ%20Inquiry"
            className="text-teal-600 hover:underline font-medium"
          >
            Contact our support team
          </a>
        </p>
      </div>
    </section>
  );
}
