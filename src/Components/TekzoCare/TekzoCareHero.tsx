"use client";


import ResponsiveContainerAssemblySection from "@/Components/TekzoCare/TekzoCareHero/ResponsiveContainerAssemblySection";

export default function TekzoCareHero() {
  const primaryColor = "#fe762d"; // Orange
  const secondaryColor = "#18ac8f"; // Teal

  return (
    <section className=" relative flex flex-col lg:flex-row items-center overflow-hidden ">
      <span className="hidden lg:block absolute bottom-[50px] right-[100px] text-[200px] font-bold text-gray-50/20">TEKZO CARE</span>

      <div
        className=" absolute bottom-[-80px] right-4 w-80 h-80 rounded-full pointer-events-none"
        style={{
          background: `radial-gradient(circle, ${primaryColor}0A 0%, transparent 70%)`,
        }}
      />

      {/* RESPONSIVE CONTAINER ASSEMBLY */}
      <ResponsiveContainerAssemblySection
        secondaryColor={secondaryColor}
        primaryColor={primaryColor}
      />

      <style jsx>{`
        @keyframes orbit-spin {
          from {
            transform: rotate(0deg);
          }
          to {
            transform: rotate(360deg);
          }
        }
      `}</style>
    </section>
  );
}
