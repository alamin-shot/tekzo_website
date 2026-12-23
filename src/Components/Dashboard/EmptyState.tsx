// --- Empty State ---
export function EmptyState() {
  return (
    <div className="flex flex-col items-center justify-center py-16 gap-3">
      {/* Camera Icon Box */}
      <div className="bg-white rounded-xl p-8 flex flex-col items-center gap-2 shadow-sm">
        <svg
          xmlns="http://www.w3.org/2000/svg"
          className="w-14 h-14 text-gray-300"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          strokeWidth={1.2}
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M3 9a2 2 0 012-2h.93a2 2 0 001.664-.89l.812-1.22A2 2 0 0110.07 4h3.86a2 2 0 011.664.89l.812 1.22A2 2 0 0018.07 7H19a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2V9z"
          />
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M15 13a3 3 0 11-6 0 3 3 0 016 0z"
          />
        </svg>
        <p className="text-xs text-gray-400 font-medium tracking-widest uppercase">
          Product Photo
        </p>
        <p className="text-xs text-gray-400 font-bold tracking-widest uppercase">
          Coming Soon
        </p>
      </div>

      <p className="text-sm text-gray-400 mt-1">Nothing to show here</p>
    </div>
  );
}
