import ContactCardsGrid from "@/app/(main)/discovery/_components/ContactCardsGrid";
import Link from "next/link";
import { FaArrowRight } from "react-icons/fa";

export default function ContactUsSection() {
  return (
    <section className="py-12 lg:py-20 rounded-3xl lg:rounded-[40px]">
      <div className="container mx-auto px-4">
        <div className="max-w-7xl mx-auto">
          {/* Section Header */}
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Get in <span className="text-secondary">Touch</span>
            </h2>
            <p className="text-base md:text-lg text-gray-600 max-w-2xl mx-auto">
              We&apos;re here to help with any questions, support needs, or
              feedback
            </p>
          </div>

          {/* Contact Cards Grid */}
          <ContactCardsGrid />

          {/* Quick Contact CTA */}
          <div className="bg-dark border border-gray-100 rounded-3xl p-8 lg:p-12 shadow-md">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
              <div>
                <h3 className="text-2xl lg:text-3xl font-bold text-gray-900 mb-4">
                  Ready to Connect?
                </h3>
                <p className="text-base lg:text-lg text-gray-700 mb-6 leading-relaxed">
                  Whether you have questions about products, need technical
                  support, or want to provide feedback, our team is ready to
                  assist you through multiple channels.
                </p>
                <ul className="space-y-2 text-gray-600">
                  <li className="flex items-center gap-2">
                    <span className="text-secondary">✓</span> Multi-channel
                    support (Phone, Email, Chat)
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="text-secondary">✓</span> Fast response
                    times guaranteed
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="text-secondary">✓</span> Expert product
                    consultations available
                  </li>
                </ul>
              </div>
              <div className="bg-dark border border-gray-200/70 bg-gradient-to-br from-secondary/10 to-primary/5 rounded-3xl p-8 text-center">
                <div className="mb-6">
                  <div className="text-5xl mb-4">💬</div>
                  <h4 className="text-xl font-bold text-gray-900 mb-2">
                    Let&apos;s Talk
                  </h4>
                  <p className="text-sm text-gray-600">
                    Fill out our contact form and we&apos;ll get back to you
                    promptly
                  </p>
                </div>
                <Link
                  href="/contact-us"
                  className="inline-flex items-center gap-3 bg-primary hover:bg-primary/90 text-white 
                           px-6 py-3 rounded-full font-semibold text-base 
                           shadow-md hover:shadow-lg transition-all duration-300 group"
                >
                  Get in Touch
                  <FaArrowRight className="group-hover:translate-x-1 transition-transform" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
