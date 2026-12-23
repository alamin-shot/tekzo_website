import { FaLightbulb, FaChartLine, FaBlog, FaArrowRight } from "react-icons/fa";
import PreFetchLink from "@/Components/ReuseableComponent/CustomUIComponent/PreFetchLink";

export default function FeaturedArticlesGrid() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
      {[
        {
          category: "Product Review",
          categoryColor: "bg-secondary text-white",
          title: "Top 5 Flagship Smartphones of 2024",
          excerpt:
            "Discover the best premium smartphones featuring cutting-edge technology, stunning displays, and exceptional camera systems.",
          readTime: "8 min read",
          icon: FaLightbulb,
          gradient: "from-secondary/10 to-transparent",
          slug: "/blog",
        },
        {
          category: "Tech Trends",
          categoryColor: "bg-primary text-white",
          title: "The Future of Wireless Audio",
          excerpt:
            "Explore how advanced audio codecs, active noise cancellation, and spatial audio are revolutionizing the listening experience.",
          readTime: "6 min read",
          icon: FaChartLine,
          gradient: "from-primary/10 to-transparent",
          slug: "/blog",
        },
        {
          category: "Buying Guide",
          categoryColor: "bg-secondary text-white",
          title: "How to Choose the Perfect Power Bank",
          excerpt:
            "Expert tips on selecting the right capacity, charging speed, and portability for your mobile lifestyle.",
          readTime: "5 min read",
          icon: FaBlog,
          gradient: "from-secondary/10 to-transparent",
          slug: "/blog",
        },
      ].map((article, index) => {
        const Icon = article.icon;
        return (
          <PreFetchLink
            href={article.slug}
            prefetch={false}
            key={index}
            className={`bg-dark bg-gradient-to-br ${article.gradient} rounded-3xl overflow-hidden
                                hover:shadow-lg transition-all duration-300 group cursor-pointer border border-gray-100`}
          >
            {/* Image Placeholder */}
            <div className="h-48 bg-dark border-b border-gray-200/60 flex items-center justify-center relative overflow-hidden">
              <Icon className="text-6xl text-gray-400 group-hover:scale-110 transition-transform duration-300" />
              <span
                className={`absolute top-4 left-4 ${article.categoryColor} px-3 py-1 rounded-full text-xs font-semibold`}
              >
                {article.category}
              </span>
            </div>

            {/* Content */}
            <div className="p-6">
              <h3 className="text-lg font-bold text-gray-900 mb-2 group-hover:text-secondary transition-colors">
                {article.title}
              </h3>
              <p className="text-sm text-gray-600 mb-4 leading-relaxed">
                {article.excerpt}
              </p>
              <div className="flex items-center justify-between text-xs text-gray-500">
                <span>{article.readTime}</span>
                <span className="text-secondary font-semibold group-hover:gap-2 flex items-center transition-all">
                  Read More
                  <FaArrowRight className="ml-1 group-hover:translate-x-1 transition-transform" />
                </span>
              </div>
            </div>
          </PreFetchLink>
        );
      })}
    </div>
  );
}
