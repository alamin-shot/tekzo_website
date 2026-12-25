import PreFetchLink from "@/Components/ReuseableComponent/CustomUIComponent/PreFetchLink";

export default function NoOffers() {
  return (
    <div className="rounded-3xl bg-white px-6 py-16 text-center text-[#0d2b2b]">
      <p className="text-xl font-semibold">No offers are running right now</p>
      <p className="mt-2 text-gray-500">New offers appear here as soon as they start.</p>
      <PreFetchLink href="/shop" className="mt-6 inline-block rounded-full bg-secondary px-7 py-3 font-medium text-white">
        See all products
      </PreFetchLink>
    </div>
  );
}
