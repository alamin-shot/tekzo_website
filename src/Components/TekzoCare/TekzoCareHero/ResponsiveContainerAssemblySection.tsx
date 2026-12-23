import { DEVICES, STATS } from "@/Components/TekzoCare/TekzoCareHero/tekzoCareHero.data";
import RightSection from "@/Components/TekzoCare/TekzoCareHero/RightSection";

interface ResponsiveContainerAssemblySectionProps {
  secondaryColor: "#18ac8f";
  primaryColor: "#fe762d";
}

export default function ResponsiveContainerAssemblySection({ secondaryColor, primaryColor }: ResponsiveContainerAssemblySectionProps) {
  return (
    <div className="relative z-10 flex flex-col lg:flex-row w-full items-center  ">
      {/* ── LEFT: CONTENT REGION ── */}
      <div className="w-full lg:flex-[1.1] py-6 lg:py-10  text-center lg:text-left flex flex-col items-center lg:items-start">
        {/* Headline - Responsive Clamped Typography Sizes */}
        <h1 className="font-extrabold leading-[1.15] tracking-tight  mb-4 text-3xl sm:text-4xl lg:text-[42px] bg-linear-to-r from-[#18ac8f] via-[#6baa0b] to-[#e96c27] bg-clip-text text-transparent ">
          Expert Repair for <br />
          iPhone, MacBook, <br />
          Samsung & All Devices
        </h1>

        {/* Subtitle - Gray text */}
        <p className="text-gray-600 text-xs sm:text-sm leading-relaxed mb-6 max-w-md mx-auto lg:mx-0">
          Fast, reliable service with <span className="text-gray-900 font-semibold">genuine parts</span> and <span className="text-gray-900 font-semibold">Certified Technicians</span> - backed by
          official TEKZO warranty parameters. Right here in Dhaka.
        </p>

        {/* Device tags - Flex wraps responsive grid layout cleanly */}
        <div className="flex flex-wrap justify-center lg:justify-start gap-1.5 sm:gap-2 mb-7 max-w-xl lg:max-w-none ">
          {DEVICES.map(({ label, icon, color }) => (
            <span key={label} className="flex items-center gap-1.5 rounded-md border border-gray-100 bg-dark px-2.5 py-1 text-[11px] sm:text-[11.5px] font-semibold text-gray-700 shadow-xs">
              {label}
            </span>
          ))}
        </div>

        {/* Action CTAs */}
        <div className="flex flex-row items-center justify-center lg:justify-start gap-3 w-full sm:w-auto mb-8">
          <button
            className="flex items-center justify-center gap-2 rounded-xl px-5 py-3 text-xs sm:text-[13.5px] font-extrabold text-white transition-all hover:-translate-y-px active:scale-[.98] shadow-md shadow-primary/10 w-1/2 sm:w-auto whitespace-nowrap cursor-pointer"
            style={{
              backgroundColor: secondaryColor,
            }}
          >
            <i className="ti ti-tool text-[15px]" aria-hidden="true" />
            Book a Repair
          </button>
          <button className="rounded-xl border border-gray-200 bg-dark px-4 py-3 text-xs sm:text-[13px] font-bold text-gray-600 transition-colors hover:border-gray-300 hover:text-gray-800 w-1/2 sm:w-auto whitespace-nowrap cursor-pointer">
            See all services
          </button>
        </div>

        {/* Stats row - Light gray dividers */}
        <div className="flex w-full sm:max-w-md overflow-hidden rounded-xl border border-gray-100 bg-dark shadow-inner">
          {STATS.map(({ val, label }, i) => (
            <div key={label} className={`flex-1 py-3 px-2 sm:px-4 text-center ${i < STATS.length - 1 ? "border-r border-gray-100" : ""}`}>
              <p className="text-lg sm:text-[20px] font-extrabold leading-none mb-1 text-gray-900">
                <span style={{ color: secondaryColor }}>{val.replace(/[^0-9]/g, "")}</span>
                <span style={{ color: secondaryColor }}>{val.replace(/[0-9]/g, "")}</span>
              </p>
              <p className="text-[9px] sm:text-[10px] font-bold uppercase tracking-wider text-gray-400">{label}</p>
            </div>
          ))}
        </div>
      </div>

      {/* ── RIGHT: VISUAL ORBIT REGION ── */}
      <RightSection secondaryColor={secondaryColor} primaryColor={primaryColor} />
    </div>
  );
}
