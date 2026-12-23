export default function AdditionalFeaturesSection() {
  return (
    <div className="grid grid-cols-2 gap-3">
      <div className="bg-white rounded-xl p-4 border border-gray-200">
        <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-teal-100 to-teal-100 flex items-center justify-center mb-3">
          <svg
            className="w-5 h-5 text-teal-600"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"
            />
          </svg>
        </div>
        <p className="text-xs font-bold text-gray-900 mb-1">
          Secure Packaging
        </p>
        <p className="text-xs text-gray-500">Protected delivery</p>
      </div>

      <div className="bg-white rounded-xl p-4 border border-gray-200">
        <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-purple-100 to-pink-100 flex items-center justify-center mb-3">
          <svg
            className="w-5 h-5 text-purple-600"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2"
            />
          </svg>
        </div>
        <p className="text-xs font-bold text-gray-900 mb-1">Order Tracking</p>
        <p className="text-xs text-gray-500">Real-time updates</p>
      </div>
    </div>
  );
}
