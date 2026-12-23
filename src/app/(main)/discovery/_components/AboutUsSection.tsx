import StatsGrid from "@/app/(main)/discovery/_components/StatsGrid";
import Link from "next/link";
import { FaArrowRight } from "react-icons/fa";

export default function AboutUsSection() {
  return (
    <section className="py-12 lg:py-20">
      <div className="container mx-auto">
        <div className="max-w-7xl mx-auto">
          {/* Section Header */}
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              About <span className="text-secondary">TEKZO</span>
            </h2>
            <p className="text-base md:text-lg text-gray-600 max-w-2xl mx-auto">
              Building trust through authentic products and exceptional
              service
            </p>
          </div>

          {/* Stats Grid */}
          <StatsGrid />

          {/* Mission Statement */}
          <div className="bg-dark bg-gradient-to-br from-secondary/10 to-transparent border border-gray-100 rounded-3xl p-8 lg:p-12 mb-8 shadow-sm">
            <h3 className="text-xl lg:text-2xl font-bold text-gray-900 mb-4 text-center lg:text-left">
              Our Mission
            </h3>
            <p className="text-base lg:text-lg text-gray-700 leading-relaxed mb-4">
              At TEKZO, we&apos;re committed to delivering 100% authentic tech
              products from world-renowned brands. We combine competitive
              pricing, official warranties, and exceptional customer service
              to create a shopping experience you can trust.
            </p>
            <p className="text-base text-gray-600 leading-relaxed">
              From the latest smartphones and audio devices to cutting-edge
              accessories, we ensure every product meets the highest
              standards of quality and authenticity.
            </p>
          </div>

          {/* CTA Button */}
          <div className="text-center">
            <Link
              href="/about-us"
              className="inline-flex items-center gap-3 bg-secondary hover:bg-secondary/90 text-white 
                       px-8 py-4 rounded-full font-semibold text-base lg:text-lg 
                       shadow-md hover:shadow-lg transition-all duration-300 group"
            >
              Learn More About Us
              <FaArrowRight className="group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
