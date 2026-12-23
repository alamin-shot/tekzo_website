export default function CartModalSkeleton() {
  return (
    <div className="animate-pulse grid grid-cols-1 md:grid-cols-12 gap-6 pt-8">
      <div className="md:col-span-3 space-y-4">
        <div className="h-56 bg-gray-300 rounded-3xl" />
      </div>
      <div className="md:col-span-6 space-y-4">
        <div className="h-10 w-3/4 bg-gray-300 rounded" />
        <div className="h-56 bg-gray-300 rounded-3xl" />
      </div>
    </div>
  );
}
