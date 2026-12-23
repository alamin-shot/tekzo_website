import Link from "next/link";
import { ShoppingBag, ArrowRight } from "lucide-react";

interface CTASectionProps {
  isLoggedIn: boolean;
}

export default function CTASection({ isLoggedIn }: CTASectionProps) {
  return (
    <div className="bg-gradient-to-r from-secondary to-primary rounded-3xl p-8 md:p-12 text-center text-white">
      <h2 className="text-2xl md:text-4xl font-extrabold mb-3 md:mb-4">
        Ready to Sell Your Device?
      </h2>
      <p className="text-lg mb-6 md:mb-8 opacity-90">
        Join thousands of satisfied sellers and get the best value for your
        used devices
      </p>
      {isLoggedIn ? (
        <Link
          href="/dashboard/sell-your-device"
          className="inline-flex items-center gap-2 bg-white text-secondary hover:bg-gray-100 px-8 py-4 rounded-xl text-lg font-bold transition-all transform hover:scale-105 shadow-lg"
        >
          <ShoppingBag size={24} />
          Start Selling Now
          <ArrowRight size={20} />
        </Link>
      ) : (
        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
          <Link
            href="/login?redirect=/dashboard/sell-your-device"
            className="inline-flex items-center gap-2 bg-white text-secondary hover:bg-gray-100 px-8 py-4 rounded-xl text-lg font-bold transition-all transform hover:scale-105 shadow-lg"
          >
            Login to Continue
            <ArrowRight size={20} />
          </Link>
        </div>
      )}
    </div>
  );
}
