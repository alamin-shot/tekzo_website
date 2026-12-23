interface WhyPeopleGoListProps {
  highlights: { title: string; description: string; }[];
}

export default function WhyPeopleGoList({ highlights }: WhyPeopleGoListProps) {
  return (
    <div className="space-y-6">
      <div className="flex flex-col items-start mt-4 lg:mt-8">
        <h2 className="text-2xl sm:text-3xl font-extrabold text-gray-900 tracking-tight">
          Why People Go There
        </h2>
        <div className="h-1.5 w-12 bg-primary mt-2 rounded-full" />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-3 lg:gap-6">
        {highlights.map((item, index) => (
          <div
            key={index}
            className="p-4 lg:p-6 rounded-xl border border-gray-100 bg-dark hover:shadow-md transition-all duration-300 shadow-xs"
          >
            <h3 className="text-xl font-extrabold text-gray-900 mb-3">
              {item.title}
            </h3>
            <p className="text-sm text-gray-800 leading-relaxed font-medium">
              {item.description}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}
