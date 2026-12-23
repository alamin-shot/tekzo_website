interface WhatTheyOfferListProps {
  offerings: { title: string; description: string; }[];
}

export default function WhatTheyOfferList({ offerings }: WhatTheyOfferListProps) {
  return (
    <div className="space-y-6">
      <div className="flex flex-col items-start mt-4 lg:mt-8">
        <h2 className="text-2xl sm:text-3xl font-extrabold text-gray-900 tracking-tight">
          What They Offer
        </h2>
        <div className="h-1.5 w-12 bg-primary mt-2 rounded-full" />
      </div>
      <p className="text-gray-800 text-base leading-relaxed mb-8 font-medium">
        Tekzo is a go-to spot for tech enthusiasts looking for both official
        and high-quality &quot;lifestyle&quot; tech. Their inventory generally
        includes.
      </p>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-3 lg:gap-6">
        {offerings.map((item, index) => (
          <div
            key={index}
            className="p-4 lg:p-6 rounded-xl border border-gray-100 bg-dark hover:shadow-md transition-all duration-300 shadow-xs"
          >
            <h3 className="text-lg font-extrabold text-gray-900 mb-2 flex items-center gap-2">
              <span className="w-2 h-2 bg-primary rounded-full" />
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
