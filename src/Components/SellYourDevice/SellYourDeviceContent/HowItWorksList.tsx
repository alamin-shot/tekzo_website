import { ArrowRight } from "lucide-react";

interface HowItWorksListProps {
  steps: { number: string; title: string; description: string; }[];
}

export default function HowItWorksList({ steps }: HowItWorksListProps) {
  return (
    <div className="mb-8 md:mb-16 lg:bg-gradient-to-br from-gray-50 to-gray-100 rounded-3xl md:p-12">
      <h2 className="text-2xl md:text-4xl font-extrabold text-gray-800 text-center mb-4 md:mb-8">
        How It Works
      </h2>
      <div className="flex flex-col lg:flex-row items-stretch my-gap ">
        {steps.map((step, index) => (
          // 1. Added flex & flex-col so children can expand vertically
          <div key={index} className="relative flex-1 flex flex-col ">
            {/* 2. Added h-full so the white card spans the full height */}
            <div className="bg-white rounded-2xl p-6 shadow-xs hover:shadow-md border border-gray-200 transition-all h-full">
              <div className="bg-gradient-to-br from-secondary to-primary text-white text-2xl font-extrabold w-16 h-16 rounded-full flex items-center justify-center mb-4">
                {step.number}
              </div>
              <h3 className="text-xl font-bold text-gray-800 mb-3">
                {step.title}
              </h3>
              <p className="text-gray-600">{step.description}</p>
            </div>

            {index < steps.length - 1 && (
              <div className="hidden md:block absolute top-1/2 -right-8 transform -translate-y-1/2 z-10">
                <ArrowRight className="w-8 h-8 text-secondary" />
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
