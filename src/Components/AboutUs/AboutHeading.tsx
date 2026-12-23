"use client"; // Required for useState in Next.js App Router

import Image from "next/image";
import { useAboutHeading } from "@/Components/AboutUs/AboutHeading/hooks/useAboutHeading";
import LeftContent from "@/Components/AboutUs/AboutHeading/LeftContent";

export default function AboutHeading() {
  const { pillKeys, setActivePill, activePill, ActiveComponent } = useAboutHeading();

  return (
    <div className="">
      <section className="py-6 lg:py-14 flex flex-col lg:flex-row items-center gap-4 lg:gap-8">
        {/* LEFT CONTENT */}
        <LeftContent
          pillKeys={pillKeys}
          setActivePill={setActivePill}
          activePill={activePill}
        />

        {/* RIGHT IMAGE SECTION */}
        <div className="flex-1 w-full max-w-xl">
          <div className="relative aspect-square lg:aspect-4/3 rounded-[16%] overflow-hidden">
            <Image
              src="/founder.webp" // Ensure this image is in your /public folder
              alt="Atick Hasan Sajib - Founder & CEO"
              fill
              className="object-cover"
              sizes="(max-width: 768px) 100vw, 50vw"
              priority
              fetchPriority="high"
            />

            {/* CEO INFO OVERLAY */}
            <div className="absolute bottom-0 right-0 left-0 p-3 lg:p-6 rounded-[2rem] rounded-t-none bg-black/40 backdrop-blur-md border border-white/20 text-center text-white">
              <h3 className="text-2xl font-bold tracking-tight">
                Atick Hasan Sajib
              </h3>
              <p className="text-sm font-light uppercase tracking-[0.3em] opacity-90 mt-1">
                Founder & CEO
              </p>
            </div>
          </div>
        </div>
      </section>
      <div className="lg:hidden grid grid-cols-2 gap-2 py-4">
        {pillKeys.map((key) => (
          <button
            key={key}
            onClick={() => setActivePill(key)}
            className={`px-4 py-2.5 rounded-xl font-bold whitespace-nowrap transition-all duration-300 cursor-pointer text-xs ${
              activePill === key
                ? "bg-primary text-white shadow-md ring-1 ring-primary/20"
                : "bg-dark text-gray-600 hover:text-gray-900 border border-gray-100 shadow-2xs"
            }`}
          >
            {key}
          </button>
        ))}
      </div>
      {/* DYNAMIC PILL CONTENT: Rendered AFTER buttons based on active selection */}
      <div className="mt-4 lg:mt-0">
        <ActiveComponent />
      </div>
    </div>
  );
}
