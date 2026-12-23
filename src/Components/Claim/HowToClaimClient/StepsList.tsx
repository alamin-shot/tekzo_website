import { Info, CheckCircle } from "lucide-react";
import type { ClaimLanguage } from "@/types/props/content";

interface StepsListProps {
  t: { banner: string; title: string; subtitle: string; langToggle: string; steps: { number: string; title: string; description: string; tips: string[]; }[]; importantNotes: { title: string; notes: string[]; }; needHelp: { title: string; description: string; button: string; }; startClaim: string; backHome: string; } | { banner: string; title: string; subtitle: string; langToggle: string; steps: { number: string; title: string; description: string; tips: string[]; }[]; importantNotes: { title: string; notes: string[]; }; needHelp: { title: string; description: string; button: string; }; startClaim: string; backHome: string; };
  language: ClaimLanguage;
}

export default function StepsList({ t, language }: StepsListProps) {
  return (
    <div className="space-y-4 lg:space-y-6 mb-12">
      {t.steps.map((step, index) => (
        <div
          key={index}
          className="bg-white rounded-2xl p-4 md:p-8 shadow-sm border border-gray-100 hover:shadow-md transition-shadow"
        >
          <div className="flex flex-col md:flex-row gap-6">
            {/* Step Number */}
            <div className="flex-shrink-0">
              <div className="w-16 h-16 bg-gradient-to-br from-secondary to-secondary/80 rounded-2xl flex items-center justify-center shadow-lg">
                <span className="text-2xl font-bold text-white">
                  {step.number}
                </span>
              </div>
            </div>

            {/* Step Content */}
            <div className="flex-1">
              <h3 className="text-xl md:text-2xl font-semibold text-gray-900 mb-3">
                {step.title}
              </h3>
              <p className="text-gray-600 mb-4 leading-relaxed">
                {step.description}
              </p>

              {/* Tips */}
              <div className="bg-blue-50 rounded-xl p-4 border border-blue-100">
                <div className="flex items-start gap-2 mb-2">
                  <Info className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" />
                  <span className="font-medium text-blue-900 text-sm">
                    {language === "en" ? "Tips:" : "টিপস:"}
                  </span>
                </div>
                <ul className="space-y-2 ml-7">
                  {step.tips.map((tip, tipIndex) => (
                    <li
                      key={tipIndex}
                      className="text-sm text-blue-800 flex items-start gap-2"
                    >
                      <CheckCircle className="w-4 h-4 text-blue-600 flex-shrink-0 mt-0.5" />
                      <span>{tip}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
