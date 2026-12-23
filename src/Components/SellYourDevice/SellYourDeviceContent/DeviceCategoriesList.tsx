import type { ForwardRefExoticComponent, RefAttributes } from "react";
import type { LucideProps } from "lucide-react";

interface DeviceCategoriesListProps {
  deviceCategories: { icon: ForwardRefExoticComponent<Omit<LucideProps, "ref"> & RefAttributes<SVGSVGElement>>; name: string; popular: boolean; }[];
}

export default function DeviceCategoriesList({ deviceCategories }: DeviceCategoriesListProps) {
  return (
    <div className="mb-8 md:mb-12 lg:mb-16">
      <h2 className="text-2xl md:text-4xl font-extrabold text-gray-800 text-center mb-4 md:mb-8">
        What Can You Sell?
      </h2>
      <div className="flex justify-center items-center gap-4 lg:gap-6 max-w-xl m-auto">
        {deviceCategories.map((category, index) => {
          const Icon = category.icon;
          return (
            <div
              key={index}
              className="relative flex-1 bg-white border-2 border-gray-200 hover:border-secondary rounded-2xl p-6 text-center transition-all transform hover:scale-105 hover:shadow-lg"
            >
              {category.popular && (
                <span className="absolute -top-2 -right-2 bg-primary text-white text-xs font-bold px-2 py-1 rounded-full">
                  Popular
                </span>
              )}
              <Icon className="w-12 h-12 mx-auto mb-3 text-secondary" />
              <p className="text-sm font-bold text-gray-800">
                {category.name}
              </p>
            </div>
          );
        })}
      </div>
    </div>
  );
}
