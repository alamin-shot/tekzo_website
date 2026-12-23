import { X, AlertCircle, Sparkles } from "lucide-react";
import type { FormEvent } from "react";
import type { useCreateLinkModal } from "@/Components/Affiliate/Tracking/CreateLinkModal/hooks/useCreateLinkModal";

interface PageProductLinkFormProps {
  createLinkModal: ReturnType<typeof useCreateLinkModal>;
  handleCreateRefLink: (e: FormEvent<HTMLFormElement>) => void;
}

export default function PageProductLinkForm({ createLinkModal, handleCreateRefLink }: PageProductLinkFormProps) {
  const { isLight, inputUrl, setInputUrl, error, setError } = createLinkModal;

  return (
    <form onSubmit={handleCreateRefLink} className="space-y-4">
      <div>
        <label
          htmlFor="ref-input-url"
          className={`block text-xs font-bold uppercase tracking-wider mb-2 ${
                  isLight ? "text-slate-600" : "text-dash-text-muted"
                }`}
        >
          Page or Product Link
        </label>
        <div className="relative">
          <input
            id="ref-input-url"
            type="text"
            value={inputUrl}
            onChange={(e) => {
              setInputUrl(e.target.value);
              if (error) setError("");
            }}
            placeholder="https://www.tekzo.com.bd/product/... or /shop"
            className={`w-full px-4 py-3 rounded-2xl border text-xs sm:text-sm font-mono focus:outline-none focus:border-sky-500 focus:ring-1 focus:ring-sky-500/30 transition pr-10 ${
                    isLight
                      ? "bg-slate-50 border-slate-200 text-slate-900 placeholder:text-slate-400"
                      : "bg-dash-surface border-dash-border text-dash-text-primary placeholder:text-dash-text-muted"
                  }`}
          />
          {inputUrl && (
            <button
              type="button"
              onClick={() => {
                setInputUrl("");
                setError("");
              }}
              className={`absolute right-3 top-1/2 -translate-y-1/2 p-1 rounded-lg ${
                      isLight ? "text-slate-400 hover:text-slate-700" : "text-dash-text-muted hover:text-dash-text-primary"
                    }`}
            >
              <X className="w-3.5 h-3.5" />
            </button>
          )}
        </div>
        {error && (
          <div className={`flex items-center gap-1.5 mt-2 text-xs font-medium ${
                  isLight ? "text-rose-600" : "text-rose-400"
                }`}>
            <AlertCircle className="w-3.5 h-3.5 flex-shrink-0" />
            <span>{error}</span>
          </div>
        )}
      </div>

      <button
        type="submit"
        className="w-full py-3 px-5 rounded-2xl bg-gradient-to-r from-sky-500 to-blue-600 hover:from-sky-400 hover:to-blue-500 text-white font-bold text-xs sm:text-sm shadow-md hover:shadow-lg transition flex items-center justify-center gap-2 cursor-pointer"
      >
        <Sparkles className="w-4 h-4" />
        <span>Create Ref Link</span>
      </button>
    </form>
  );
}
