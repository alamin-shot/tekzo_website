import AboutSectionHeading from "@/Components/AboutUs/ReuseableComponent/AboutSectionHeading";
import type { useAboutHeading } from "@/Components/AboutUs/AboutHeading/hooks/useAboutHeading";

type LeftContentProps = Pick<
  ReturnType<typeof useAboutHeading>,
  | "pillKeys" | "setActivePill" | "activePill"
>;

export default function LeftContent({ pillKeys, setActivePill, activePill }: LeftContentProps) {
  return (
    <div className="flex-1 flex flex-col justify-between self-stretch">
      <div className="">
        <AboutSectionHeading>Our Story</AboutSectionHeading>

        {/* STATIC TEXT: This stays the same */}
        <div className="space-y-3 lg:space-y-4 text-gray-800 font-medium text-sm mb-4 lg:text-lg leading-relaxed lg:pr-15">
          <div className="">
            <span className="font-bold text-gray-900">TEKZO</span> is more than a
            seller—it’s an{" "}
            <span className="font-bold text-gray-900">
              <span className="font-bold text-gray-900">
                officially authorized gateway to genuine multi-branded
                reseller chain shop
              </span>{" "}
            </span>{" "}
            for your premier destination for authentic smartphones,
            cutting‑edge gadgets, and high‑quality tech accessories in
            Bangladesh.
          </div>
          <div className="">
            At <span className="font-bold text-gray-900">TEKZO</span>, we believe that
            technology should enhance everyday life — not complicate it. Our
            mission is to bring the latest mobile devices, trusted
            accessories, and innovative tech solutions under one roof,
            making it easy and exciting for customers to explore, compare,
            and shop with confidence.
          </div>
          <div className="">
            Founded as part of the vision to elevate the tech shopping
            experience locally, TEKZO strives to blend in every interaction.
            Whether you’re looking for flagship smartphones, smart watches,
            premium earphones, power solutions, or lifestyle gadgets, our
            carefully curated collection reflects the best products from
            leading global brands paired with competitive pricing.
          </div>
        </div>
      </div>

      {/* INTERACTIVE BUTTONS */}
      <div className="hidden lg:flex items-center gap-2 lg:gap-4">
        {pillKeys.map((key) => (
          <button
            key={key}
            onClick={() => setActivePill(key)}
            className={`px-6 py-3 rounded-xl font-bold whitespace-nowrap transition-all duration-300 cursor-pointer text-sm ${
                  activePill === key
                    ? "bg-primary text-white shadow-md ring-1 ring-primary/20"
                    : "bg-dark text-gray-800 hover:text-gray-950 border border-gray-100 shadow-2xs"
                }`}
          >
            {key}
          </button>
        ))}
      </div>
    </div>
  );
}
