export default function OutsideDhakaCard() {
  return (
    <div className="bg-white rounded-2xl border-2 border-gray-200 overflow-hidden hover:border-gray-300 transition-colors shadow-sm">
      <div className="p-5">
        <div className="flex items-start justify-between mb-4">
          <div className="flex-1">
            <p className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-1">
              Outside Dhaka
            </p>
            <h4 className="text-2xl lg:text-3xl font-extrabold text-gray-900">
              3-5 Business Days
            </h4>
          </div>
          <div className="shrink-0">
            <span className="inline-flex items-center px-4 py-2 rounded-lg bg-gradient-to-r from-gray-200 to-gray-300 text-gray-700 text-xs font-bold uppercase">
              Standard
            </span>
          </div>
        </div>
        <div className="flex items-center gap-2 text-sm text-gray-600">
          <svg
            className="w-5 h-5 text-blue-500"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
            />
          </svg>
          <span className="font-medium">Nationwide coverage</span>
        </div>
      </div>
    </div>
  );
}
