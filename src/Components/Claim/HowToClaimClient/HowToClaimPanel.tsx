import HowToClaimSection from "@/Components/Claim/HowToClaimClient/HowToClaimSection";
import Header from "@/Components/Claim/HowToClaimClient/Header";
import StepsList from "@/Components/Claim/HowToClaimClient/StepsList";
import { AlertCircle } from "lucide-react";
import Link from "next/link";
import type { ClaimLanguage } from "@/types/props/content";

interface HowToClaimPanelProps {
  toggleLanguage: () => void;
  t: { banner: string; title: string; subtitle: string; langToggle: string; steps: { number: string; title: string; description: string; tips: string[]; }[]; importantNotes: { title: string; notes: string[]; }; needHelp: { title: string; description: string; button: string; }; startClaim: string; backHome: string; } | { banner: string; title: string; subtitle: string; langToggle: string; steps: { number: string; title: string; description: string; tips: string[]; }[]; importantNotes: { title: string; notes: string[]; }; needHelp: { title: string; description: string; button: string; }; startClaim: string; backHome: string; };
  language: ClaimLanguage;
}

export default function HowToClaimPanel({ toggleLanguage, t, language }: HowToClaimPanelProps) {
  return (
    <div className="bg-dark my-mt my-rounded">
      <div className="max-w-5xl mx-auto px-4 py-12 pt-22 md:py-16 relative">
        <HowToClaimSection toggleLanguage={toggleLanguage} t={t} />
        {/* Header Section */}
        <Header t={t} toggleLanguage={toggleLanguage} />

        {/* Steps Section */}
        <StepsList t={t} language={language} />

        {/* Important Notes Section */}
        <div className="bg-amber-50 rounded-2xl p-6 md:p-8 border border-amber-100 mb-8">
          <div className="flex items-start gap-3 mb-4">
            <AlertCircle className="w-6 h-6 text-amber-600 flex-shrink-0 mt-1" />
            <h2 className="text-2xl font-bold text-amber-900">
              {t.importantNotes.title}
            </h2>
          </div>
          <ul className="space-y-3">
            {t.importantNotes.notes.map((note, index) => (
              <li
                key={index}
                className="flex items-start gap-3 text-amber-900"
              >
                <span className="w-1.5 h-1.5 bg-amber-600 rounded-full mt-2 flex-shrink-0"></span>
                <span className="text-sm md:text-base">{note}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Need Help Section */}
        <div className="bg-gradient-to-br from-gray-900 to-gray-800 rounded-2xl p-6 md:p-8 text-center text-white mb-8">
          <h2 className="text-2xl font-bold mb-2">{t.needHelp.title}</h2>
          <p className="text-gray-300 mb-6 max-w-2xl mx-auto">
            {t.needHelp.description}
          </p>
          <Link
            href="/contact-us"
            className="inline-block bg-white text-gray-900 px-8 py-3 rounded-xl font-medium hover:bg-gray-100 transition-all shadow-lg"
          >
            {t.needHelp.button}
          </Link>
        </div>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link href="/claim-your-warranty">
            <button className="w-full sm:w-auto px-8 py-4 bg-secondary text-white font-semibold rounded-xl hover:bg-secondary/90 active:scale-[0.99] transition-all shadow-lg text-base">
              {t.startClaim}
            </button>
          </Link>
          <Link href="/">
            <button className="w-full sm:w-auto px-8 py-4 bg-white text-gray-700 font-semibold rounded-xl border-2 border-gray-200 hover:bg-gray-50 transition-all text-base">
              {t.backHome}
            </button>
          </Link>
        </div>
      </div>
    </div>
  );
}
