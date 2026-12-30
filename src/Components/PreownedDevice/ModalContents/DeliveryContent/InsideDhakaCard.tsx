export default function InsideDhakaCard() {
  return (
    <div className="bg-white rounded-2xl border-2 border-gray-200 overflow-hidden hover:border-amber-300 transition-colors shadow-sm">
      <div className="p-5">
        <div className="flex items-start justify-between mb-4">
          <div className="flex-1">
            <p className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-1">
              Inside Dhaka
            </p>
            <h4 className="text-2xl lg:text-3xl font-extrabold text-gray-900">
              2-3 Business Days
            </h4>
          </div>
          <div className="shrink-0">
            <span className="inline-flex items-center px-4 py-2 rounded-lg bg-gradient-to-r from-amber-500 to-orange-500 text-white text-xs font-bold uppercase shadow-md">
              Fast
            </span>
          </div>
        </div>
        <div className="flex items-center gap-2 text-sm text-gray-600">
          <svg
            className="w-5 h-5 text-teal-500"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M5 13l4 4L19 7"
            />
          </svg>
          <span className="font-medium">Express delivery available</span>
        </div>
      </div>
    </div>
  );
}
