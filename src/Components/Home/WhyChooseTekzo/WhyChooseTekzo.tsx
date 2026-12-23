import { benefits } from "@/Components/Home/WhyChooseTekzo/whyChooseTekzo.data";
import DesktopList from "@/Components/Home/WhyChooseTekzo/DesktopList";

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
          <p className="text-base md:text-lg text-gray-600 max-w-3xl mx-auto">Amplifying your digital experience with pristine, genuine devices and a support team dedicated entirely to you.</p>
        </div>

        {/* Mobile: All Horizontal Cards */}
        <div className="flex flex-col gap-4 lg:hidden">
          {benefits.map((benefit, index) => {
            const Icon = benefit.icon;
            return (
              <div
                key={index}
                className={`bg-gradient-to-br ${benefit.gradient} rounded-3xl p-5 
                           flex items-center gap-4 shadow-xs 
                           hover:shadow-md transition-all duration-300 group`}
              >
                <div
                  className={`w-12 h-12 ${benefit.iconBg} ${benefit.iconColor} rounded-lg 
                             flex items-center justify-center shrink-0 
                             group-hover:scale-110 transition-transform duration-300 shadow-sm bg-white/80`}
                >
                  <Icon className="text-xl" />
                </div>
                <div className="flex-1">
                  <h3 className="text-base font-bold text-gray-900 mb-1">{benefit.title}</h3>
                  <p className="text-xs md:text-sm text-gray-700 leading-relaxed">{benefit.description}</p>
                </div>
              </div>
            );
          })}
        </div>

        {/* Desktop: Asymmetric Grid */}
        <DesktopList featured={featured} secondary={secondary} />
      </div>
    </section>
  );
}
