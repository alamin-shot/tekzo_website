import { CheckCircle } from "lucide-react";

export default function BenefitsGrid() {
  return (
    <div className="mb-8 md:mb-16">
      <h2 className="text-2xl md:text-4xl font-extrabold text-gray-800 text-center mb-6 md:mb-12">
        Additional Benefits
      </h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 lg:gap-6">
        <div className="bg-white border-2 border-gray-200 rounded-2xl p-6 flex gap-4 hover:border-secondary transition-all">
          <div className="flex-shrink-0">
            <div className="w-12 h-12 rounded-full bg-green-100 flex items-center justify-center">
              <CheckCircle className="w-6 h-6 text-green-600" />
            </div>
          </div>
          <div>
            <h3 className="text-lg font-bold text-gray-800 mb-2">
              Data Security Guarantee
            </h3>
            <p className="text-gray-600 text-sm">
              We provide guidance on how to securely wipe your data before
              selling. Your privacy matters to us.
            </p>
          </div>
        </div>

        <div className="bg-white border-2 border-gray-200 rounded-2xl p-6 flex gap-4 hover:border-secondary transition-all">
          <div className="flex-shrink-0">
            <div className="w-12 h-12 rounded-full bg-blue-100 flex items-center justify-center">
              <CheckCircle className="w-6 h-6 text-blue-600" />
            </div>
          </div>
          <div>
            <h3 className="text-lg font-bold text-gray-800 mb-2">
              No Hidden Fees
            </h3>
            <p className="text-gray-600 text-sm">
              What you see is what you get. No surprise deductions or hidden
              charges in the process.
            </p>
          </div>
        </div>

        <div className="bg-white border-2 border-gray-200 rounded-2xl p-6 flex gap-4 hover:border-secondary transition-all">
          <div className="flex-shrink-0">
            <div className="w-12 h-12 rounded-full bg-purple-100 flex items-center justify-center">
              <CheckCircle className="w-6 h-6 text-purple-600" />
            </div>
          </div>
          <div>
            <h3 className="text-lg font-bold text-gray-800 mb-2">
              Expert Support Team
            </h3>
            <p className="text-gray-600 text-sm">
              Our dedicated support team is here to help you throughout the
              selling process.
            </p>
          </div>
        </div>

        <div className="bg-white border-2 border-gray-200 rounded-2xl p-6 flex gap-4 hover:border-secondary transition-all">
          <div className="flex-shrink-0">
            <div className="w-12 h-12 rounded-full bg-orange-100 flex items-center justify-center">
              <CheckCircle className="w-6 h-6 text-orange-700" />
            </div>
          </div>
          <div>
            <h3 className="text-lg font-bold text-gray-800 mb-2">
              Flexible Payment Options
            </h3>
            <p className="text-gray-600 text-sm">
              Receive payments through multiple secure methods including bank
              transfer and mobile banking.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
