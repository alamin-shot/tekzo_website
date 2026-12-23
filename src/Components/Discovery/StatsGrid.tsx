import { FaUsers, FaAward, FaHandshake, FaTrophy } from "react-icons/fa";

export default function StatsGrid() {
  return (
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6 mb-10">
      {[
        {
          icon: FaUsers,
          number: "50,000+",
          label: "Happy Customers",
          gradient: "from-secondary/20 to-secondary/5",
        },
        {
          icon: FaAward,
          number: "100+",
          label: "Premium Brands",
          gradient: "from-primary/20 to-primary/5",
        },
        {
          icon: FaHandshake,
          number: "5 Years",
          label: "Of Excellence",
          gradient: "from-secondary/20 to-secondary/5",
        },
        {
          icon: FaTrophy,
          number: "99%",
          label: "Satisfaction Rate",
          gradient: "from-primary/20 to-primary/5",
        },
      ].map((stat, index) => {
        const Icon = stat.icon;
        return (
          <div
            key={index}
            className={`bg-dark bg-gradient-to-br ${stat.gradient} rounded-2xl lg:rounded-3xl p-6 text-center
                                hover:shadow-lg transition-all duration-300 group cursor-pointer border border-gray-100`}
          >
            <Icon className="text-3xl lg:text-4xl text-secondary mx-auto mb-3 group-hover:scale-110 transition-transform" />
            <h3 className="text-2xl lg:text-3xl font-bold text-gray-900 mb-1">
              {stat.number}
            </h3>
            <p className="text-sm lg:text-base text-gray-600">
              {stat.label}
            </p>
          </div>
        );
      })}
    </div>
  );
}
