import ReviewProductInfo from "@/Components/Dashboard/Reviews/ReviewProduct/ReviewProductInfo";
import { Camera } from "lucide-react";
import Link from "next/link";
import type { useReviewProduct } from "@/Components/Dashboard/Reviews/ReviewProduct/hooks/useReviewProduct";

interface ReviewFormProps {
  reviewProduct: ReturnType<typeof useReviewProduct>;
}

export default function ReviewForm({ reviewProduct }: ReviewFormProps) {
  const {
    feedback, setFeedback, fileInputRef, fileName, handleFileChange, handlePost, loading,
  } = reviewProduct;

  return (
    <div className="bg-white dark:bg-[#0f182c] rounded-3xl border border-slate-200/80 dark:border-white/10 shadow-sm p-6 sm:p-8 space-y-8">
      {/* Product Info & Rating */}
      <ReviewProductInfo reviewProduct={reviewProduct} />

      {/* Form: Feedback & Photo */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Feedback */}
        <div className="space-y-2">
          <label className="text-[11px] font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wider">
            Write Your Feedback
          </label>
          <textarea
            value={feedback}
            onChange={(e) => setFeedback(e.target.value)}
            rows={5}
            className="w-full bg-slate-50 dark:bg-white/[0.04] border border-slate-200/80 dark:border-white/10 rounded-2xl px-4 py-3 text-sm text-slate-900 dark:text-white placeholder:text-slate-400 dark:placeholder:text-slate-500 resize-none outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 transition-all"
            placeholder="How was the build quality, speed, packaging, and overall value?"
          />
        </div>

        {/* Attach File */}
        <div className="space-y-2">
          <label className="text-[11px] font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wider">
            Attach Product Photo (Optional)
          </label>
          <div
            onClick={() => fileInputRef.current?.click()}
            className="border-2 border-dashed border-slate-200 dark:border-white/10 hover:border-emerald-500 dark:hover:border-emerald-500/50 rounded-2xl p-6 flex flex-col items-center justify-center text-center cursor-pointer transition-colors bg-slate-50/50 dark:bg-white/[0.01] h-[130px] group"
          >
            <div className="w-9 h-9 rounded-xl bg-slate-100 dark:bg-white/5 flex items-center justify-center text-slate-400 group-hover:text-emerald-500 mb-1.5 transition-colors">
              <Camera size={20} />
            </div>
            <span className="text-xs font-bold text-slate-700 dark:text-slate-300">
              {fileName || "Click to upload an image"}
            </span>
            <span className="text-[10px] text-slate-400 mt-0.5">
              PNG, JPG up to 5MB
            </span>
            <input
              ref={fileInputRef}
              type="file"
              accept="image/*"
              className="hidden"
              onChange={handleFileChange}
            />
          </div>
        </div>
      </div>

      {/* Action Buttons */}
      <div className="flex justify-end gap-3 pt-4 border-t border-slate-100 dark:border-white/5">
        <Link
          href="/dashboard/to-reviews"
          className="dash-btn dash-btn-secondary px-6 py-2.5 text-xs"
        >
          Cancel
        </Link>
        <button
          onClick={handlePost}
          disabled={loading}
          className="dash-btn dash-btn-primary px-8 py-2.5 text-xs"
        >
          {loading ? "Submitting..." : "Submit Review"}
        </button>
      </div>
    </div>
  );
}
