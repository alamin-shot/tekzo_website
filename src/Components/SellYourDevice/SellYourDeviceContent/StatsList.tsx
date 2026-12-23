import type { ForwardRefExoticComponent, RefAttributes } from "react";
import type { LucideProps } from "lucide-react";

interface StatsListProps {
  stats: { icon: ForwardRefExoticComponent<Omit<LucideProps, "ref"> & RefAttributes<SVGSVGElement>>; value: string; label: string; }[];
}

export default function StatsList({ stats }: StatsListProps) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 lg:gap-6 mb-8 md:mb-16">
      {stats.map((stat, index) => {
        const Icon = stat.icon;
        return (
          <div
            key={index}
            className="bg-gradient-to-br from-secondary/10 to-primary/10 rounded-2xl p-8 text-center transform hover:scale-105 transition-all"
          >
            <Icon className="w-12 h-12 mx-auto mb-4 text-secondary" />
            <h3 className="text-4xl font-extrabold text-gray-800 mb-2">
              {stat.value}
            </h3>
            <p className="text-gray-600 font-semibold">{stat.label}</p>
          </div>
        );
      })}
    </div>
  );
}
