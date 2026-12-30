import Image from "next/image";
import { MdVerified } from "react-icons/md";

/** The heading of /used-device. */
export default function UsedDeviceHero() {
  return (
    <div className="flex items-center gap-3 lg:gap-4">
      <div className="w-16 h-16 lg:w-20 lg:h-20 p-2 shrink-0 rounded-full border-3 border-gray-200 flex items-center justify-center overflow-hidden bg-gradient-to-br from-gray-50 to-gray-100 shadow-sm">
        <Image src="/sidebar-icons/used-device.png" alt="Used Device" width={60} height={60} className="object-contain w-full" />
      </div>
      <div>
        <div className="flex items-center gap-2">
          <h1 className="text-xl lg:text-2xl font-bold text-gray-900">Used Phone Price in Bangladesh</h1>
          <MdVerified className="text-blue-500 text-lg lg:text-xl shrink-0" />
        </div>
        <p className="mt-1 text-sm text-gray-600 xl:max-w-[365px]">Compare used and second hand phone prices in Bangladesh. Every phone shows its battery health, condition and price.</p>
      </div>
    </div>
  );
}
