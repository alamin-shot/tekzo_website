import BusinessOwnerPanel from "@/Components/ReuseableComponent/Form/BusinessForm/BusinessOwnerPanel";
import type { useBusinessForm } from "@/Components/ReuseableComponent/Form/BusinessForm/hooks/useBusinessForm";

interface BusinessOwnerBodyProps {
  businessForm: ReturnType<typeof useBusinessForm>;
  title: string;
}

export default function BusinessOwnerBody({ businessForm, title }: BusinessOwnerBodyProps) {
  const {
    submitAttempted, errorCount, handleSubmit, formData, handleTextChange,
    isSubmitDisabled,
  } = businessForm;

  return (
    <div className="form-card">
      {/* Error summary banner — only after submit attempt */}
      {submitAttempted && errorCount > 0 && (
        <div className="error-banner">
          <div className="error-banner-icon">!</div>
          <div className="error-banner-text">
            <strong>
              {errorCount} field{errorCount > 1 ? "s" : ""} need{errorCount === 1 ? "s" : ""} your attention
            </strong>
            Please fill in all highlighted fields correctly before submitting.
          </div>
        </div>
      )}

      <form onSubmit={handleSubmit} noValidate>
        <BusinessOwnerPanel businessForm={businessForm} />

        {/* Policy checkbox */}
        <div className="policy-section">
          <div className="policy-checkbox-row">
            <input id="agreedToPolicy" name="agreedToPolicy" type="checkbox" className="policy-checkbox" checked={formData.agreedToPolicy} onChange={handleTextChange} />
            <label htmlFor="agreedToPolicy" className="policy-text">
              I have read and agree to the{" "}
              <a href="#" className="policy-link capitalize">
                {title} Policy.
              </a>{" "}
              <span className="required-star">*</span>
            </label>
          </div>
        </div>

        {/* Submit */}
        <div className="form-footer">
          {submitAttempted && errorCount > 0 && (
            <div className="submit-error-count">
              ⚠ {errorCount} error{errorCount > 1 ? "s" : ""} remaining
            </div>
          )}
          <button type="submit" className="submit-btn" disabled={isSubmitDisabled}>
            Apply Now
          </button>
        </div>
      </form>
    </div>
  );
}
