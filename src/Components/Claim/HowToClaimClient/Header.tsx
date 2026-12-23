import Title from "@/Components/ReuseableComponent/Title";

interface HeaderProps {
  t: { banner: string; title: string; subtitle: string; langToggle: string; steps: { number: string; title: string; description: string; tips: string[]; }[]; importantNotes: { title: string; notes: string[]; }; needHelp: { title: string; description: string; button: string; }; startClaim: string; backHome: string; } | { banner: string; title: string; subtitle: string; langToggle: string; steps: { number: string; title: string; description: string; tips: string[]; }[]; importantNotes: { title: string; notes: string[]; }; needHelp: { title: string; description: string; button: string; }; startClaim: string; backHome: string; };
  toggleLanguage: () => void;
}

export default function Header({ t, toggleLanguage }: HeaderProps) {
  return (
    <div className="text-center mb-12 relative">
      <div className="flex justify-center mb-2">
        <Title> {t.title}</Title>
      </div>
      <p className="text-gray-600 text-base md:text-lg max-w-2xl mx-auto">
        {t.subtitle}
      </p>
      {/* Language Toggle Button - Fixed Position */}
      <div className="hidden lg:block absolute right-0 top-0">
        <button
          onClick={toggleLanguage}
          className="bg-white px-4 py-2 rounded-lg shadow-lg border border-gray-200 hover:bg-gray-50 transition-all flex items-center gap-2 text-sm font-medium text-gray-700"
        >
          <svg
            className="w-4 h-4"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth="2"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M3 5h12M9 3v2m1.048 9.5A18.022 18.022 0 016.412 9m6.088 9h7M11 21l5-10 5 10M12.751 5C11.783 10.77 8.07 15.61 3 18.129"
            />
          </svg>
          {t.langToggle}
        </button>
      </div>
    </div>
  );
}
