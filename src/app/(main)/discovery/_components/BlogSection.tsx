import FeaturedArticlesGrid from "@/app/(main)/discovery/_components/FeaturedArticlesGrid";
import Link from "next/link";
import { FaArrowRight } from "react-icons/fa";

export default function BlogSection() {
  return (
    <section className="py-12 lg:py-20">
      <div className="container mx-auto">
        <div className="max-w-7xl mx-auto">
          {/* Section Header */}
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Insights & <span className="text-secondary">Updates</span>
            </h2>
            <p className="text-base md:text-lg text-gray-600 max-w-2xl mx-auto">
              Stay informed with the latest tech news, product reviews, and
              industry trends
            </p>
          </div>

          {/* Featured Articles Grid */}
          <FeaturedArticlesGrid />

          {/* Blog CTA Card */}
          <div className="bg-dark border border-gray-100 rounded-3xl p-8 lg:p-12 text-center shadow-sm">
            <h3 className="text-2xl lg:text-3xl font-bold text-gray-900 mb-4">
              Explore Our Complete Blog Library
            </h3>
            <p className="text-base lg:text-lg text-gray-700 mb-6 max-w-2xl mx-auto">
              Access hundreds of articles covering product launches, tech
              tutorials, industry analysis, and expert recommendations
            </p>
            <Link
              href="/blog"
              className="inline-flex items-center gap-3 bg-secondary hover:bg-secondary/90 text-white 
                       px-8 py-4 rounded-full font-semibold text-base lg:text-lg 
                       shadow-md hover:shadow-lg transition-all duration-300 group"
            >
              Visit Our Blog
              <FaArrowRight className="group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
