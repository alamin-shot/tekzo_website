import Link from "next/link";

interface DynamicGridProps {
  partnerData: { title: string; desc: string; icon: string; color: string; hasPolicy: boolean; link: string; }[];
}

export default function DynamicGrid({ partnerData }: DynamicGridProps) {
  return (
    <div className="grid grid-cols-2 lg:grid-cols-3 gap-x-4 gap-y-14  lg:gap-x-10  lg:gap-y-24 justify-center">
      {partnerData.map((item, index) => (
        <div
          key={index}
          className={`relative bg-dark rounded-3xl lg:rounded-[40px] p-2 lg:p-12 pt-12 pb-6 lg:pt-16 flex flex-col items-center justify-between transition-all duration-300 hover:shadow-xl ${
                index >= 3
                  ? "lg:translate-x-1/2"
                  : "" /* Centers the bottom two on desktop */
              }`}
        >
          {/* Floating Icon Circle */}
          <div
            className={`absolute -top-8 lg:-top-10 w-14 h-14  lg:w-20 lg:h-20  rounded-full bg-gradient-to-br ${item.color} flex items-center justify-center text-3xl lg:text-4xl shadow-xl`}
          >
            {item.icon}
          </div>

          <h3 className="text-xl lg:text-3xl xl:text-4xl font-medium text-[#6c757d] mb-4 xl:mb-8 whitespace-nowrap">
            {item.title}
          </h3>

          <p className="text-center text-gray-500 text-[8px] lg:text-base xl:text-lg leading-relaxed mb-6 lg:mb-12">
            {item.desc}
          </p>

          {/* Action Buttons */}
          <div className="flex flex-wrap justify-center gap-1 lg:gap-4 mt-auto w-full">
            <Link
              href={item.link}
              className="bg-[#00b551] hover:bg-[#00a249] text-center  text-white text-xs lg:text-sm py-1 lg:py-2 rounded-lg  font-normal  lg:font-semibold transition-colors min-w-[100px] lg:min-w-[120px] cursor-pointer"
            >
              Apply
            </Link>
            {item.hasPolicy && (
              <button className="bg-[#ffae2c] hover:bg-[#f9a51d] text-white text-xs lg:text-sm  py-1 lg:py-2 rounded-lg  font-normal  lg:font-semibold transition-colors min-w-[100px] lg:min-w-[120px] cursor-pointer">
                See Policy
              </button>
            )}
          </div>
        </div>
      ))}
    </div>
  );
}
