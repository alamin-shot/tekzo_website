"use client";
import InsideDhakaCard from "@/Components/PreownedDevice/ModalContents/DeliveryContent/InsideDhakaCard";
import OutsideDhakaCard from "@/Components/PreownedDevice/ModalContents/DeliveryContent/OutsideDhakaCard";
import AdditionalFeaturesSection from "@/Components/PreownedDevice/ModalContents/DeliveryContent/AdditionalFeaturesSection";

/**
 * Delivery Information Modal Content
 * Displays delivery timelines and shipping information
 */
export default function DeliveryContent() {
  return (
    <div className="space-y-4">
      {/* Inside Dhaka Card */}
      <InsideDhakaCard />

      {/* Outside Dhaka Card */}
      <OutsideDhakaCard />

      {/* Important Note */}
      <div className="bg-gradient-to-br from-blue-50 to-indigo-50 rounded-xl p-5 border border-blue-200">
        <div className="flex items-start gap-3">
          <div className="w-6 h-6 rounded-full bg-blue-500 flex items-center justify-center shrink-0 mt-0.5">
            <svg
              className="w-4 h-4 text-white"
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
          </div>
          <div>
            <p className="text-sm font-bold text-gray-900 mb-1">
              Important Notice
            </p>
            <p className="text-xs text-gray-600 leading-relaxed">
              Delivery charges vary based on location and parcel weight.
              Standard rates apply. Actual delivery time may vary depending on
              your exact location and order processing time.
            </p>
          </div>
        </div>
      </div>

      {/* Additional Features */}
      <AdditionalFeaturesSection />
    </div>
  );
}
