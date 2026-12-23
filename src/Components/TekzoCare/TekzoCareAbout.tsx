"use client";

import Image from "next/image";
import RightSideSection from "@/Components/TekzoCare/TekzoCareAbout/RightSideSection";

export default function TekzoCareAbout() {
  const primaryColor = "#fe762d"; // Orange
  const secondaryColor = "#18ac8f"; // Teal

  const brands = [
    "Apple",
    "Samsung",
    "Xiaomi",
    "OnePlus",
    "Oppo",
    "Vivo",
    "Realme",
  ];
  const services = [
    "Screen Issue",
    "Battery Replacement",
    "Charging Port",
    "Water Damage",
  ];

  return (
    <section className="py-5 pt-10 lg:pt-5 ">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        {/* ── LEFT SIDE: MODERN GEOMETRIC IMAGE COMPOSITION ── */}
        <div className="lg:col-span-5 relative flex justify-center aspect-3/4 lg:aspect-3/4 2xl:aspect-square">
          {/* Main Image Frame with sleek overlapping borders */}
          <div className="relative z-10 w-full rounded-3xl lg:rounded-[40px] overflow-hidden shadow-xl group">
            <Image
              src="/tekzo-care/mobile-repairing-technician.png" // Replace with your actual asset path
              alt="Tekzo Care professional technician repairing a smartphone"
              fill sizes="(max-width: 1023px) 100vw, 50vw"
              className="object-cover transition-transform duration-700 group-hover:scale-105"
              priority // Optional: adds preloading if this section sits high up on the page viewport
              fetchPriority="high"
            />
          </div>
        </div>

        {/* ── RIGHT SIDE: CONTENT & TYPOGRAPHY ── */}
        <RightSideSection
          primaryColor={primaryColor}
          brands={brands}
          services={services}
          secondaryColor={secondaryColor}
        />
      </div>
    </section>
  );
}
