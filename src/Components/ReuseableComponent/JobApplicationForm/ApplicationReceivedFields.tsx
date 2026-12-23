import { X, Check } from "lucide-react";
import NameForm from "@/Components/ReuseableComponent/JobApplicationForm/NameForm";
import type { useApplicationForm } from "@/Components/ReuseableComponent/JobApplicationForm/hooks/useApplicationForm";

interface ApplicationReceivedFieldsProps {
  applicationForm: ReturnType<typeof useApplicationForm>;
}

export default function ApplicationReceivedFields({ applicationForm }: ApplicationReceivedFieldsProps) {
  const {
    showModal, animate, closeModal, handleSubmit, formData, handleChange, error, loading,
  } = applicationForm;

  return (
    <div className="min-h-screen lg:py-12 lg:px-4 relative font-sans">
      {/* SUCCESS MODAL */}
      {showModal && (
        <div
          className={`fixed inset-0 z-50 flex items-center justify-center p-6 transition-opacity duration-300 ease-out
            ${animate ? "opacity-100" : "opacity-0"}`}
        >
          <div
            className="absolute inset-0 bg-slate-900/40 backdrop-blur-[2px]"
            onClick={closeModal}
          />
          <div
            className={`relative bg-white w-full max-w-sm rounded-3xl p-8 shadow-2xl border border-slate-100 transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)]
              ${animate ? "translate-y-0 scale-100" : "translate-y-8 scale-[0.95]"}`}
          >
            <button
              onClick={closeModal}
              className="absolute top-5 right-5 text-slate-400 hover:text-slate-600 transition-colors"
            >
              <X size={20} />
            </button>
            <div className="flex justify-center mb-6">
              <div
                className={`h-16 w-16 rounded-full bg-teal-50 flex items-center justify-center transition-all duration-700 delay-200
                ${animate ? "opacity-100 scale-100" : "opacity-0 scale-50"}`}
              >
                <Check size={32} className="text-secondary" strokeWidth={3} />
              </div>
            </div>
            <h2 className="text-xl font-bold text-slate-800 mb-2 text-center">
              Application Received
            </h2>
            <p className="text-slate-500 text-sm text-center leading-relaxed mb-8">
              Thank you for applying. Our team will review your profile and
              contact you if your skills match our requirements.
            </p>
            <button
              onClick={closeModal}
              className="w-full bg-[#00a88e] hover:bg-[#008d77] text-white font-bold py-3.5 rounded-xl transition-all active:scale-[0.98]"
            >
              Done
            </button>
          </div>
        </div>
      )}

      {/* FORM CONTAINER */}
      <div className="max-w-4xl mx-auto bg-white lg:rounded-[2.5rem] lg:shadow-sm lg:border border-slate-100 overflow-hidden">
        <div className="border-b border-slate-100 py-8 text-center mb-4 lg:mb-0">
          <h1 className="text-primary text-xl lg:text-2xl font-bold tracking-tight capitalize">
            Job Application
          </h1>
        </div>

        <NameForm
          handleSubmit={handleSubmit}
          formData={formData}
          handleChange={handleChange}
          error={error}
          loading={loading}
        />
      </div>
    </div>
  );
}
