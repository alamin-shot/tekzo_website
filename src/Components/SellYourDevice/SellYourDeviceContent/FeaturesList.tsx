import type { ForwardRefExoticComponent, RefAttributes } from "react";
import type { LucideProps } from "lucide-react";

interface FeaturesListProps {
  features: { icon: ForwardRefExoticComponent<Omit<LucideProps, "ref"> & RefAttributes<SVGSVGElement>>; title: string; description: string; }[];
}

export default function FeaturesList({ features }: FeaturesListProps) {
  return (
    <div className="mb-8 md:mb-16">
      <h2 className="text-2xl md:text-4xl font-extrabold text-gray-800 text-center mb-6 md:mb-12">
        Why Sell on Tekzo?
      </h2>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6">
        {features.map((feature, index) => {
          const Icon = feature.icon;
          return (
            <div
              key={index}
              className="bg-white border border-gray-200 rounded-2xl p-6 hover:shadow-xl transition-all transform hover:-translate-y-2"
            >
              <div className="bg-secondary/10 w-14 h-14 rounded-xl flex items-center justify-center mb-4">
                <Icon className="w-7 h-7 text-secondary" />
              </div>
              <h3 className="text-lg font-bold text-gray-800 mb-2">
                {feature.title}
              </h3>
              <p className="text-sm text-gray-600">{feature.description}</p>
            </div>
          );
        })}
      </div>
    </div>
  );
}
