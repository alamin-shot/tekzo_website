import { PRIMARY, SECONDARY } from "@/Components/SellYourDevice/sellYourDevice.data";

export default function SellYourDeviceSection() {
  return (
    <div
      className="w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6"
      style={{
        background: `linear-gradient(135deg, ${PRIMARY}, ${SECONDARY})`,
      }}
    >
      <svg
        className="w-10 h-10 text-white"
        fill="none"
        viewBox="0 0 24 24"
        stroke="currentColor"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={2.5}
          d="M5 13l4 4L19 7"
        />
      </svg>
    </div>
  );
}
