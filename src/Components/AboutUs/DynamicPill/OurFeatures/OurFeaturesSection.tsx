import AboutSectionHeading from "@/Components/AboutUs/ReuseableComponent/AboutSectionHeading";
import { formatHtml } from "@/helpers/formatHtml";
import Image from "next/image";

interface OurFeaturesSectionProps {
  index: number;
  data: { title: string; content: string; image: string; reverse: boolean; }[];
  section: { title: string; content: string; image: string; reverse: boolean; };
}

export default function OurFeaturesSection({ index, data, section }: OurFeaturesSectionProps) {
  return (
    <div
      className={`flex flex-col-reverse md:flex-row items-center mt-8 lg:mt-0 gap-5 lg:gap-10 xl:gap-15 ${index === data.length - 1 ? "mb-0" : "mb-10"} lg: dp  ${section.reverse ? "lg:flex-row-reverse" : ""}`}
    >
      {/* Text Content */}
      <div className="flex-7">
        <span className="hidden lg:block">
          <AboutSectionHeading>{section.title}</AboutSectionHeading>
        </span>
        <p className="text-gray-800 leading-relaxed text-sm md:text-base font-medium rendered-html" dangerouslySetInnerHTML={{ __html: formatHtml(section.content) }} />
      </div>

      {/* Image Content */}
      <div className="flex-5 w-full">
        <div className="relative ">
          <Image src={section.image} alt={section.title} width={1000} height={800} sizes="(max-width: 768px) 100vw, 40vw" className="w-full h-auto object-cover  rounded-[17%]" />
        </div>
      </div>
    </div>
  );
}
