import AboutSectionHeading from "../../ReuseableComponent/AboutSectionHeading";
import OurFeaturesSection from "@/Components/AboutUs/DynamicPill/OurFeatures/OurFeaturesSection";
import { data } from "@/Components/AboutUs/DynamicPill/OurFeatures/ourFeatures.data";

const OurFeatures = () => {
  return (
    <div className="">
      {data.map((section, index) => (
        <section key={index}>
          <span className="lg:hidden">
            <AboutSectionHeading>{section.title}</AboutSectionHeading>
          </span>
          <OurFeaturesSection index={index} data={data} section={section} />
        </section>
      ))}
    </div>
  );
};

export default OurFeatures;
