import Link from "next/link";
import { ShoppingBag, ArrowRight } from "lucide-react";

interface HeroProps {
  isLoggedIn: boolean;
}

export default function Hero({ isLoggedIn }: HeroProps) {
  return (
    <div className="text-center mb-6 md:mb-10">
      <h1 className="text-3xl md:text-5xl font-extrabold text-gray-800 mb-3 md:mb-4">
        Turn Your Old Devices into{" "}
        <span className="text-secondary">Cash Today</span>
      </h1>
      <p className="text-base md:text-lg text-gray-600 max-w-2xl mx-auto mb-6 md:mb-8">
        Sell your used smartphones, tablets, laptops and more. Get the best
        price with a safe, secure, and hassle-free process.
      </p>

      {/* CTA Button */}
      {isLoggedIn ? (
        <Link
          href="/dashboard/sell-your-device"
          className="inline-flex items-center gap-2 bg-secondary hover:bg-secondary/90 text-white px-8 py-4 rounded-xl text-lg font-bold transition-all transform hover:scale-105 shadow-lg hover:shadow-xl"
        >
          <ShoppingBag size={24} />
          Sell Your Device Now
          <ArrowRight size={20} />
        </Link>
      ) : (
        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
          <Link
            href="/login?redirect=/dashboard/sell-your-device"
            className="inline-flex items-center gap-2 bg-secondary hover:bg-secondary/90 text-white px-8 py-4 rounded-xl text-lg font-bold transition-all transform hover:scale-105 shadow-lg hover:shadow-xl"
          >
            Login/Register to Sell
            <ArrowRight size={20} />
          </Link>
        </div>
      )}
    </div>
  );
}
