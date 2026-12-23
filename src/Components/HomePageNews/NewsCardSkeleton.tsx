export function NewsCardSkeleton() {
  return (
    <div className="bg-white rounded-2xl overflow-hidden border border-gray-100 shadow-sm flex flex-col h-full animate-pulse">
      <div className="relative aspect-5/3 bg-gray-200" />
      <div className="p-4 lg:p-6 flex flex-col flex-1 gap-3">
        <div className="h-3 bg-gray-100 rounded-full w-1/3" />
        <div className="h-5 bg-gray-200 rounded-full w-3/4" />
        <div className="h-5 bg-gray-200 rounded-full w-1/2" />
        <div className="flex flex-col gap-2 mt-2">
          <div className="h-3 bg-gray-100 rounded-full w-full" />
          <div className="h-3 bg-gray-100 rounded-full w-full" />
          <div className="h-3 bg-gray-100 rounded-full w-2/3" />
        </div>
      </div>
    </div>
  );
}
