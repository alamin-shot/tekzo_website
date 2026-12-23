import { ORBIT_ITEMS } from "@/Components/TekzoCare/TekzoCareHero/tekzoCareHero.data";

interface RightSectionProps {
  secondaryColor: "#18ac8f";
  primaryColor: "#fe762d";
}

export default function RightSection({ secondaryColor, primaryColor }: RightSectionProps) {
  return (
    <div className="w-full lg:flex-[0.9] flex items-center justify-center px-6 sm:px-10 py-10 sm:py-16 lg:py-12 relative mt-4 lg:mt-0 ">
      {/* Orbit dynamic framework wrapper container */}
      <div className="relative w-48 h-48 sm:w-56 sm:h-56 my-4 ">
        {/* Orbit rings - Secondary Teal */}
        <div className="absolute inset-0 rounded-full border" style={{ borderColor: `${secondaryColor}20` }} />
        <div className="absolute -inset-6 sm:-inset-7 rounded-full border" style={{ borderColor: `${secondaryColor}10` }} />

        {/* Spinning dot animation tracking system */}
        <div className="absolute inset-0 rounded-full" style={{ animation: "orbit-spin 12s linear infinite" }}>
          <span
            className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 w-1.5 h-1.5 rounded-full"
            style={{
              backgroundColor: secondaryColor,
              boxShadow: `0 0 8px ${secondaryColor}`,
            }}
          />
        </div>

        {/* Device icons at cardinal positions */}
        {ORBIT_ITEMS.map(({ icon, pos, color }, index) => (
          <div key={index} className={`absolute ${pos} flex h-11 w-11 items-center justify-center rounded-xl border border-gray-300 bg-dark shadow-sm sm:h-12 sm:w-12`}>
            <span className={color}>{icon}</span>
          </div>
        ))}

        {/* Center Core Badge */}
        <div
          className=" absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-16 h-16 sm:w-[72px] sm:h-[72px] flex flex-col items-center justify-center gap-0.5 rounded-[16px] sm:rounded-[18px] border shadow-sm bg-dark"
          style={{
            borderColor: `${primaryColor}40`,
          }}
        >
          <i className="ti ti-tool text-xl sm:text-2xl" style={{ color: primaryColor }} aria-hidden="true" />
          <span className="text-[8px] font-extrabold tracking-widest uppercase " style={{ color: primaryColor }}>
            Care
          </span>
        </div>
      </div>

      {/* Warranty Badge - Hidden on very small items to save structural space layout */}
      <div className="absolute top-0 right-4 sm:right-2 flex items-center gap-2 rounded-xl border border-gray-100 bg-dark px-2.5 py-1.5 sm:px-3 sm:py-2 shadow-sm scale-90 sm:scale-100">
        <i className="ti ti-shield-check text-base" style={{ color: secondaryColor }} aria-hidden="true" />
        <div>
          <p className="text-[8px] font-bold uppercase tracking-wider text-gray-400">Warranty</p>
          <p className="text-[11px] font-extrabold text-gray-800">Tekzo Certified</p>
        </div>
      </div>

      {/* Location Badge */}
      <div className="absolute bottom-0 left-4 sm:left-auto sm:right-2 flex items-center gap-2 rounded-xl border border-gray-200 shadow-sm bg-dark px-2.5 py-1.5 sm:px-3 sm:py-2 scale-90 sm:scale-100">
        <i className="ti ti-map-pin text-pink-600 text-base" aria-hidden="true" />
        <div>
          <p className="text-[8px] font-bold uppercase tracking-wider text-gray-400">Location</p>
          <p className="text-[11px] font-extrabold text-gray-800">
            Jamuna Future Park,
            <br /> Dhaka, Bangladesh
          </p>
        </div>
      </div>
    </div>
  );
}
