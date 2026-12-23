import Title2 from "@/Components/ReuseableComponent/Title2";
import { nodeOf } from "@/lib/render";
import TrackedOrderDetails from "@/Components/OrderTracking/TrackedOrderDetails";
import OrderTrackingSection from "@/Components/OrderTracking/OrderTrackingSection";
import type { useOrderTracking } from "@/Components/OrderTracking/hooks/useOrderTracking";

interface TrackOrderPanelProps {
  orderTracking: ReturnType<typeof useOrderTracking>;
  error: unknown;
}

export default function TrackOrderPanel({ orderTracking, error }: TrackOrderPanelProps) {
  const {
    trackingId, setTrackingId, handleTrack, loading, order, od, activeStep, rawStatus,
  } = orderTracking;

  return (
    <div className="flex flex-col items-center px-4 py-10 lg:py-16">
      {/* Header */}
      <div className="text-center mb-12">
        <Title2>Track Your Order</Title2>
        <p className="text-gray-400 text-sm md:text-base max-w-sm mx-auto leading-relaxed">
          Enter your order number below to check the current status of your
          order.
        </p>
      </div>

      {/* Search */}
      <div className="flex gap-3 w-full max-w-lg mb-2">
        <div className="relative flex-1">
          <svg
            className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-300"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
          >
            <circle cx="11" cy="11" r="8" />
            <line x1="21" y1="21" x2="16.65" y2="16.65" />
          </svg>
          <input
            type="text"
            placeholder="Enter Order Number..."
            value={trackingId}
            onChange={(e) => setTrackingId(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && handleTrack()}
            className="w-full pl-10 pr-4 py-3.5 rounded-full border border-gray-200 bg-white text-gray-800 text-sm outline-none focus:border-secondary focus:ring-4 focus:ring-teal-50 transition placeholder-gray-300 shadow-sm"
          />
        </div>
        <button
          onClick={handleTrack}
          disabled={loading}
          className="px-6 py-3.5 bg-secondary text-white text-sm font-semibold rounded-full hover:shadow-lg cursor-pointer hover:-translate-y-0.5 active:scale-95 transition-all duration-150 disabled:opacity-60 disabled:cursor-not-allowed whitespace-nowrap"
        >
          {loading ? "Tracking…" : "Track Now"}
        </button>
      </div>

      {nodeOf(error && (
        <p className="text-red-400 text-sm mb-6 text-center">{nodeOf(error)}</p>
      ))}

      {/* Loading dots */}
      {loading && (
        <div className="flex gap-1.5 mt-4">
          {[0, 1, 2].map((i) => (
            <span
              key={i}
              className="w-2 h-2 rounded-full bg-secondary animate-bounce"
              style={{ animationDelay: `${i * 0.15}s` }}
            />
          ))}
        </div>
      )}

      {/* Order Summary Card */}
      {nodeOf(order && !loading && (
        <TrackedOrderDetails
          od={od}
          trackingId={trackingId}
          activeStep={activeStep}
          rawStatus={rawStatus}
        />
      ))}

      {/* Timeline */}
      {nodeOf(order && !loading && (
        <OrderTrackingSection orderTracking={orderTracking} />
      ))}
    </div>
  );
}
