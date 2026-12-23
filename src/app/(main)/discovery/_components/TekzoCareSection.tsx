import FeaturesGrid from "@/app/(main)/discovery/_components/FeaturesGrid";
import Link from "next/link";
import { FaArrowRight } from "react-icons/fa";

export default function TekzoCareSection() {
  return (
    <section className="py-12 lg:py-20 rounded-3xl lg:rounded-[40px]">
      <div className="container mx-auto px-4">
        <div className="max-w-7xl mx-auto">
          {/* Section Header */}
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              <span className="text-secondary">TEKZO Care</span> - Premium
              Protection
            </h2>
            <p className="text-base md:text-lg text-gray-600 max-w-2xl mx-auto">
              Comprehensive device protection and ongoing support for
              ultimate peace of mind
            </p>
          </div>

          {/* Features Grid */}
          <FeaturesGrid />

          {/* Value Proposition Card */}
          <div className="bg-dark border border-gray-100 rounded-3xl p-8 lg:p-12 mb-8 shadow-sm">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
              <div>
                <h3 className="text-2xl lg:text-3xl font-bold text-gray-900 mb-4">
                  Why Choose TEKZO Care?
                </h3>
                <ul className="space-y-3">
                  {[
                    "Fast repair turnaround times",
                    "Genuine replacement parts guaranteed",
                    "Transparent pricing with no hidden fees",
                    "Priority service for care members",
                    "Device health monitoring and alerts",
                  ].map((item, idx) => (
                    <li key={idx} className="flex items-start gap-3">
                      <div className="w-6 h-6 rounded-full bg-secondary/10 flex items-center justify-center shrink-0 mt-0.5">
                        <span className="text-secondary text-sm">✓</span>
                      </div>
                      <span className="text-gray-700">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="bg-dark border border-gray-200/70 bg-gradient-to-br from-secondary/10 to-primary/5 rounded-2xl p-8 text-center">
                <div className="text-5xl lg:text-6xl font-bold text-secondary mb-3">
                  24/7
                </div>
                <p className="text-lg text-gray-800 font-semibold mb-2">
                  Always Available
                </p>
                <p className="text-sm text-gray-600">
                  Our care team never sleeps, ensuring your devices are
                  always protected
                </p>
              </div>
            </div>
          </div>

          {/* CTA Button */}
          <div className="text-center">
            <Link
              href="/TEKZO-care"
              className="inline-flex items-center gap-3 bg-primary hover:bg-primary/90 text-white 
                       px-8 py-4 rounded-full font-semibold text-base lg:text-lg 
                       shadow-md hover:shadow-lg transition-all duration-300 group"
            >
              Explore TEKZO Care
              <FaArrowRight className="group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
