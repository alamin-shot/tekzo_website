import WhyPeopleGoList from "@/Components/AboutUs/DynamicPill/AboutStores/WhyPeopleGoList";
import WhatTheyOfferList from "@/Components/AboutUs/DynamicPill/AboutStores/WhatTheyOfferList";
import HeroCoreInfo from "@/Components/AboutUs/DynamicPill/AboutStores/HeroCoreInfo";

export default function AboutStores() {
  const offerings = [
    {
      title: "Mobile Accessories",
      description:
        "Brands or Non-Brands Mobile phones, Premium cases (like Pitaka or UAG), fast chargers, and high-end screen protectors.",
    },
    {
      title: "Audio Gear",
      description:
        "A wide range of TWS earbuds, neckbands, and Bluetooth speakers from global brands like Anker, Edifier, and Xiaomi.",
    },
    {
      title: "Smart Home & Lifestyle",
      description: "Smartwatches, power banks, and small smart home devices.",
    },
    {
      title: "Computing",
      description:
        "Occasionally stocks PC peripherals such as gaming mice and mechanical keyboards.",
    },
  ];

  const highlights = [
    {
      title: "Authenticity",
      description:
        "They are often cited as a reliable alternative to smaller, unofficial kiosks, focusing on genuine global brands.",
    },
    {
      title: "Variety",
      description:
        " If you are looking for a specific brand of charger or a durable phone case that isn't available in standard mobile shops, Tekzo usually has it in stock.",
    },
  ];

  return (
    <section className="text-gray-800">
      <div className="">
        {/* --- Hero Section & Core Info --- */}
        <HeroCoreInfo />

        {/* --- What They Offer Section --- */}
        <WhatTheyOfferList offerings={offerings} />

        {/* --- Why People Go There Section --- */}
        <WhyPeopleGoList highlights={highlights} />
      </div>
    </section>
  );
}
