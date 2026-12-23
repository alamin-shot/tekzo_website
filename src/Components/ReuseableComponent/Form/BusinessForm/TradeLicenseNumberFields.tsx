import type { useBusinessForm } from "@/Components/ReuseableComponent/Form/BusinessForm/hooks/useBusinessForm";

interface TradeLicenseNumberFieldsProps {
  businessForm: ReturnType<typeof useBusinessForm>;
}

export default function TradeLicenseNumberFields({ businessForm }: TradeLicenseNumberFieldsProps) {
  const { hasError, inputClass, formData, handleTextChange, errors } = businessForm;

  return (
    <div className="field-row field-row-2">
      <div className="field-group">
        <label className={`field-label${hasError("tradeLicenseNumber") ? " label-error" : ""}`} htmlFor="tradeLicenseNumber">
          Trade License Number <span className="required-star">*</span>
        </label>
        <input
          id="tradeLicenseNumber"
          name="tradeLicenseNumber"
          type="text"
          className={inputClass("tradeLicenseNumber")}
          placeholder="Trade License Number"
          value={formData.tradeLicenseNumber}
          onChange={handleTextChange}
        />
        {hasError("tradeLicenseNumber") && <span className="field-error-msg">{errors.tradeLicenseNumber}</span>}
      </div>
      <div className="field-group">
        <label className={`field-label${hasError("platformUrl") ? " label-error" : ""}`} htmlFor="platformUrl">
          Platform URL <span className="required-star">*</span>
        </label>
        <input
          id="platformUrl"
          name="platformUrl"
          type="url"
          className={inputClass("platformUrl")}
          placeholder="https://business.com"
          value={formData.platformUrl}
          onChange={handleTextChange}
        />
        {hasError("platformUrl") && <span className="field-error-msg">{errors.platformUrl}</span>}
      </div>
    </div>
  );
}
