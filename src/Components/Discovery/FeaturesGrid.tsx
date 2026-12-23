import { FaShieldAlt, FaHeadset, FaCog } from "react-icons/fa";

export default function FeaturesGrid() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
      {[
        {
          icon: FaShieldAlt,
          title: "Complete Protection",
          description:
            "Extended warranty coverage, accidental damage protection, and hassle-free claims process for all your devices.",
          gradient: "from-secondary/20 to-secondary/5",
        },
        {
          icon: FaHeadset,
          title: "24/7 Support",
          description:
            "Round-the-clock customer support with dedicated care specialists ready to assist you whenever you need help.",
          gradient: "from-primary/20 to-primary/5",
        },
        {
          icon: FaCog,
          title: "Proactive Maintenance",
          description:
            "Regular device checkups, software updates, and preventive care to keep your technology running at peak performance.",
          gradient: "from-secondary/20 to-secondary/5",
        },
      ].map((feature, index) => {
        const Icon = feature.icon;
        return (
          <div
            key={index}
            className={`bg-dark bg-gradient-to-br ${feature.gradient} rounded-3xl p-6 lg:p-8
                               hover:shadow-lg transition-all duration-300 group border border-gray-100`}
          >
            <div
              className="w-14 h-14 lg:w-16 lg:h-16 bg-dark border border-gray-200/80 rounded-2xl flex items-center justify-center 
                       mb-5 shadow-sm group-hover:scale-110 transition-transform"
            >
              <Icon className="text-2xl lg:text-3xl text-secondary" />
            </div>
            <h3 className="text-lg lg:text-xl font-bold text-gray-900 mb-3">
              {feature.title}
            </h3>
            <p className="text-sm lg:text-base text-gray-700 leading-relaxed">
              {feature.description}
            </p>
          </div>
        );
      })}
    </div>
  );
}
