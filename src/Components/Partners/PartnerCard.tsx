import Title2 from "../ReuseableComponent/Title2";
import DynamicGrid from "@/Components/Partners/PartnerCard/DynamicGrid";

const PartnerCard = () => {
  const partnerData = [
    {
      title: "B2B",
      desc: "Driving growth through business-to-business solutions.",
      icon: "👥", // Replace with your SVG icons
      color: "from-[#07de5d] to-[#00642F]",
      hasPolicy: true,
      link: "/partners/b2b-register",
    },
    {
      title: "Dealership",
      desc: "Your trusted partner for premium products and seamless services.",
      icon: "🤝",
      color: "from-[#8E8FF5] to-[#292A78]",
      hasPolicy: true,
      link: "/partners/become-a-dealer",
    },
    {
      title: "Retailer",
      desc: "Elevating shopping experiences, one product at a time.",
      icon: "🏪",
      color: "from-[#CF8A05] to-[#893603]",
      hasPolicy: true,
      link: "/partners/retailer",
    },
    {
      title: "Franchise",
      desc: "Elevating shopping experiences, one product at a time.",
      icon: "🏢",
      color: "from-[#F10402] to-[#4B341D]",
      hasPolicy: false,
      link: "/partners/franchise",
    },
    {
      title: "Corporate Order",
      desc: "Tailored solutions for your business needs.",
      icon: "🏢",
      color: "from-[#7A7A7A] to-[#202020]",
      hasPolicy: false,
      link: "/partners/corporate",
    },
  ];

  return (
    <section className=" bg-white min-h-screen text-[#07de5d]">
      <div className="">
        {/* Header Section */}
        <div className="text-center mb-24">
          <Title2>Become a Valued Partner</Title2>
          <p className="text-base text-gray-500">
            Grow Your Business with TEKZO.
          </p>
          <p className="text-base text-gray-500">
            Your Next Big Business Move.
          </p>
        </div>

        {/* Dynamic Grid */}
        <DynamicGrid partnerData={partnerData} />
      </div>
    </section>
  );
};

export default PartnerCard;
