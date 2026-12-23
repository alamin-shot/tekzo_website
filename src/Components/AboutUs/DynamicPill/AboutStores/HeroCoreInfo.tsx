import Image from "next/image";

export default function HeroCoreInfo() {
  return (
    <div className="w-full flex flex-col gap-4 lg:gap-6 items-stretch">
      {/* Store Image Wrapper */}
      <div className="w-full relative aspect-[4/2] lg:aspect-[3/1] rounded-2xl overflow-hidden bg-dark border border-gray-100">
        <Image
          src="/store-banner.jpeg"
          alt="Tekzo Store Outlet at Jamuna Future Park"
          width={1200}
          height={400}
          sizes="100vw"
          className="w-full h-full object-cover transition-transform duration-700 hover:scale-105"
        />
      </div>

      {/* Core Text Info Card */}
      <div className="w-full flex flex-col justify-between p-4 lg:p-6 2xl:p-8 sm:p-10 rounded-2xl border border-gray-100 bg-dark shadow-sm">
        <div>
          <span className="text-xs font-semibold tracking-widest text-primary/80 uppercase">
            Premium Retailer
          </span>
          <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight mt-2 mb-6 text-gray-900">
            Tekzo <span className="text-gray-500 font-light">Store</span>
          </h1>

          <p className="text-gray-800 text-base leading-relaxed mb-4 font-medium">
            Tekzo is a popular gadget and electronics shop located in{" "}
            <span className="text-gray-950 font-bold">
              Jamuna Future Park
            </span>
            , primarily known for specializing in premium tech accessories
            and mobile gadgets.
          </p>
          <p className="text-gray-800 text-base lg:text-lg leading-relaxed mb-8 font-medium">
            While specific shop numbering can occasionally shift in large
            malls, here is the standard breakdown for Tekzo in Jamuna Future
            Park.
          </p>
        </div>

        {/* Location & Vibe Specs */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 lg:gap-6 pt-6 border-t border-gray-200/80">
          <div>
            <h3 className="text-xs font-extrabold text-gray-500 uppercase tracking-wider mb-1">
              Zone / Block
            </h3>
            <p className="text-sm text-gray-900 font-medium">
              <span className="text-primary font-bold">Block A</span>{" "}
              <br />
              (typically found on Level 4, which is the main hub for
              electronics and mobile phones).
            </p>
          </div>
          <div>
            <h3 className="text-xs font-extrabold text-gray-500 uppercase tracking-wider mb-1">
              Ambiance
            </h3>
            <p className="text-sm text-gray-900 font-medium">
              The shop usually features a modern, clean, and well-lit
              &quot;tech-hub&quot; aesthetic, designed for customers to test and feel
              gadgets before purchasing.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
