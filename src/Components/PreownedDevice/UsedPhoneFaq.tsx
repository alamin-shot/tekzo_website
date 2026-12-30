import { FaqAccordion, FaqCard } from "@/Components/Home/HomeFAQ/FaqAccordion";
import { USED_PHONE_FAQ } from "@/data/PreownedDevice/usedPhoneFaq.data";

/** Rendered on the server, so Google reads the answers that the pop-up only shows after a click. */
export default function UsedPhoneFaq() {
  return (
    <section aria-labelledby="used-phone-faq" className="py-6 lg:py-8">
      <h2 id="used-phone-faq" className="text-2xl md:text-3xl font-extrabold text-gray-900 leading-tight mb-6">
        Frequently Asked Questions
      </h2>
      <FaqAccordion>
        <div className="flex flex-col gap-3.5">
          {USED_PHONE_FAQ.map(({ question, answer }, index) => (
            <FaqCard key={question} index={index} question={question}>
              <p>{answer}</p>
            </FaqCard>
          ))}
        </div>
      </FaqAccordion>
    </section>
  );
}
