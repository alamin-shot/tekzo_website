import { benefits } from "@/data/Home/WhyChooseTekzo/whyChooseTekzo.data";
import BenefitCard from "@/Components/Home/WhyChooseTekzo/BenefitCard";

export default function WhyChooseTekzo() {
  const featured = benefits.slice(0, 2);
  const secondary = benefits.slice(2);

  return (
    <section>
      <div className="">
        {/* Section Header */}
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Why Smart Shoppers Choose <span className="text-secondary">TEKZO?</span>
          </h2>
          <p className="text-base md:text-lg text-gray-600 max-w-3xl mx-auto">A phone and gadget shop at Jamuna Future Park, Dhaka, delivering across Bangladesh.</p>
        </div>

        {/* One column on phones; from lg two large cards beside four rows */}
        <div className="flex flex-col gap-4 lg:grid lg:grid-cols-12 lg:gap-5 lg:items-stretch">
          <div className="flex flex-col gap-4 lg:col-span-5 lg:gap-5">
            {featured.map((benefit) => <BenefitCard key={benefit.title} benefit={benefit} isLarge />)}
          </div>
          <div className="flex flex-col gap-4 lg:col-span-7 lg:justify-between">
            {secondary.map((benefit) => <BenefitCard key={benefit.title} benefit={benefit} />)}
          </div>
        </div>
      </div>
    </section>
  );
}
