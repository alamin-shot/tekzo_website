import type { IconType } from "react-icons/lib";

interface DesktopListProps {
  featured: { icon: IconType; title: string; description: string; gradient: string; iconBg: string; iconColor: string; }[];
  secondary: { icon: IconType; title: string; description: string; gradient: string; iconBg: string; iconColor: string; }[];
}

export default function DesktopList({ featured, secondary }: DesktopListProps) {
  return (
    <div className="hidden lg:grid grid-cols-12 gap-5 items-stretch">
      {/* Left Column - 2 Large Featured Cards */}
      <div className="col-span-5 flex flex-col gap-5 ">
        {featured.map((benefit, index) => {
          const Icon = benefit.icon;
          return (
            <div
              key={index}
              className={`flex-1 bg-gradient-to-br ${benefit.gradient} rounded-[40px] p-8 
                           flex flex-col items-center justify-center text-center
                           shadow-xs hover:shadow-md 
                           transition-all duration-300 group`}
            >
              <div
                className={`w-16 h-16 ${benefit.iconBg} ${benefit.iconColor} rounded-[40px] 
                             flex items-center justify-center mb-5 shrink-0 
                             group-hover:scale-110 transition-transform duration-300 shadow-sm bg-white/80`}
              >
                <Icon className="text-3xl" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">{benefit.title}</h3>
              <p className="text-base text-gray-700 leading-relaxed">{benefit.description}</p>
            </div>
          );
        })}
      </div>

      {/* Right Column - 4 Stacked Horizontal Cards */}
      <div className="col-span-7 flex flex-col justify-between gap-4">
        {secondary.map((benefit, index) => {
          const Icon = benefit.icon;
          return (
            <div
              key={index}
              className={`flex-1 bg-gradient-to-br ${benefit.gradient} rounded-3xl p-5 
                           flex items-center gap-4 shadow-xs 
                           hover:shadow-md transition-all duration-300 group`}
            >
              <div
                className={`w-12 h-12 ${benefit.iconBg} ${benefit.iconColor} rounded-lg 
                             flex items-center justify-center shrink-0 
                             group-hover:scale-110 transition-transform duration-300 shadow-sm bg-white/80`}
              >
                <Icon className="text-xl" />
              </div>
              <div className="flex-1">
                <h3 className="text-base font-bold text-gray-900 mb-1">{benefit.title}</h3>
                <p className="text-sm text-gray-700 leading-relaxed">{benefit.description}</p>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
