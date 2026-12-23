export default function FAQSection() {
  return (
    <div className="mt-8 md:mt-12">
      <h2 className="text-2xl md:text-4xl font-extrabold text-gray-800 text-center mb-6 md:mb-12">
        Frequently Asked Questions
      </h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 lg:gap-6">
        <div className="bg-white border border-gray-200 rounded-2xl p-6">
          <h3 className="text-lg font-bold text-gray-800 mb-2">
            What devices can I sell?
          </h3>
          <p className="text-gray-600 text-sm">
            You can sell smartphones and tablets. Just make sure they are in
            working condition.
          </p>
        </div>

        <div className="bg-white border border-gray-200 rounded-2xl p-6">
          <h3 className="text-lg font-bold text-gray-800 mb-2">
            How long does it take to sell?
          </h3>
          <p className="text-gray-600 text-sm">
            Once you list your device, you can start receiving offers
            immediately. The entire process typically takes 3-7 days.
          </p>
        </div>

        <div className="bg-white border border-gray-200 rounded-2xl p-6">
          <h3 className="text-lg font-bold text-gray-800 mb-2">
            Is my data safe?
          </h3>
          <p className="text-gray-600 text-sm">
            We recommend factory resetting your device before shipping. We
            also provide a data wipe guide to ensure complete data removal.
          </p>
        </div>

        <div className="bg-white border border-gray-200 rounded-2xl p-6">
          <h3 className="text-lg font-bold text-gray-800 mb-2">
            What if my device has issues?
          </h3>
          <p className="text-gray-600 text-sm">
            You can still sell devices with minor issues. Just be honest about
            the condition when listing, and you&apos;ll receive appropriate offers.
          </p>
        </div>
      </div>
    </div>
  );
}
