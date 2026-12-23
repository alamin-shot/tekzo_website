import AboutUsSection from "@/app/(main)/discovery/_components/AboutUsSection";
import TekzoCareSection from "@/app/(main)/discovery/_components/TekzoCareSection";
import BlogSection from "@/app/(main)/discovery/_components/BlogSection";
import ContactUsSection from "@/app/(main)/discovery/_components/ContactUsSection";
import Link from "next/link";
import { FaArrowRight } from "react-icons/fa";
import PageDescription from "@/Components/ReuseableComponent/PageDescription";
import type { JsonRecord } from "@/types/json";

interface DiscoveryContentProps {
  seoData: JsonRecord | undefined;
}

export default function DiscoveryContent({ seoData }: DiscoveryContentProps) {
  return (
    <main className="min-h-screen my-mt">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-secondary/10 via-primary/5 to-secondary/10 py-16 lg:py-24 rounded-3xl lg:rounded-[40px]">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 mb-6">
            Discover the{" "}
            <span className="text-transparent bg-clip-text gradient-r">
              TEKZO Experience
            </span>
          </h1>
          <p className="text-lg md:text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            Your gateway to premium technology solutions, dedicated care
            services, industry insights, and seamless communication
          </p>
        </div>
      </section>

      {/* About Us Section */}
      <AboutUsSection />

      {/* TEKZO Care Section */}
      <TekzoCareSection />

      {/* Blog Section */}
      <BlogSection />

      {/* Contact Us Section */}
      <ContactUsSection />

      {/* Bottom CTA Banner */}
      <section className="py-12 lg:py-16 mt-12 lg:mt-16 bg-gradient-to-tl lg:bg-gradient-to-r from-primary lg:from-secondary lg:via-primary to-secondary rounded-3xl lg:rounded-[40px]">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            Experience the TEKZO Difference
          </h2>
          <p className="text-base md:text-lg text-white/90 mb-8 max-w-2xl mx-auto">
            Join thousands of satisfied customers who trust TEKZO for
            authentic products and exceptional service
          </p>
          <Link
            href="/shop"
            className="inline-flex items-center gap-3 bg-white hover:bg-gray-100 text-secondary 
                     px-8 py-4 rounded-full font-bold text-base lg:text-lg 
                     shadow-lg hover:shadow-xl transition-all duration-300 group"
          >
            Start Shopping
            <FaArrowRight className="group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>
      </section>
      <PageDescription
        title="Learn More About TEKZO Discovery"
        description={seoData?.description}
      />
    </main>
  );
}
