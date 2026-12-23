// A plain block instead of null while the chunk downloads — without this,
// the first click on any of these tabs rendered nothing for a moment (the
// AnimatePresence exit collapses the old tab first), then the content
// popped in all at once once the chunk arrived, reading as a jolt. Once a
// tab's chunk is cached, later clicks mount instantly and never show this.
export const TabSkeleton = () => (
  <div className="min-h-[300px] animate-pulse space-y-3 p-4 lg:p-8">
    <div className="h-4 bg-gray-200 rounded w-1/3" />
    <div className="h-4 bg-gray-200 rounded w-full" />
    <div className="h-4 bg-gray-200 rounded w-5/6" />
    <div className="h-4 bg-gray-200 rounded w-2/3" />
  </div>
);
