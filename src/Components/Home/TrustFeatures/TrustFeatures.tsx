"use client";

import { Headphones, PackageCheck, Truck, Shield, BadgeCheck } from "lucide-react";

const TrustFeatures = () => {
  const features = [
    {
      icon: Headphones,
      title: "Help 24/7",
      description: "Call or message us at any hour, any day of the week.",
    },
    {
      icon: PackageCheck,
      title: "Authorised Voltme Dealer",
      description: "Voltme has officially authorised TEKZO to sell its products.",
    },
    {
      icon: Truck,
      title: "Delivery in 2–5 Business Days",
      description: "Dhaka takes 2–3 business days and other districts 3–5, after 1–2 days of processing.",
    },
    {
      icon: Shield,
      title: "Many Ways to Pay",
      description: "Cash on delivery, bKash, Nagad, cards and credit card EMI.",
    },
    {
      icon: BadgeCheck,
      title: "Used Phones Checked",
      description: "We check every used phone on 30+ points before we sell it.",
    },
  ];

  return (
    <section className="bg-gradient-to-tl from-secondary/20 to-secondary/5 rounded-[40px] py-12 lg:py-16">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-6 lg:gap-8">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <div key={index} className="flex flex-col items-center text-center group">
                {/* Icon Circle */}
                <div className="w-16 h-16 lg:w-20 lg:h-20 rounded-full bg-secondary flex items-center justify-center mb-4 transition-transform duration-300 group-hover:scale-110 group-hover:shadow-lg">
                  <Icon className="w-8 h-8 lg:w-10 lg:h-10 text-white" strokeWidth={2} />
                </div>

                {/* Title */}
                <h3 className="text-base lg:text-lg font-bold text-gray-800 mb-2">{feature.title}</h3>

                {/* Description */}
                <p className="text-sm text-gray-600 leading-relaxed">{feature.description}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default TrustFeatures;
