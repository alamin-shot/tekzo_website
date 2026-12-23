import type { useBusinessForm } from "@/Components/ReuseableComponent/Form/BusinessForm/hooks/useBusinessForm";

interface BusinessOwnerFieldsProps {
  businessForm: ReturnType<typeof useBusinessForm>;
}

export default function BusinessOwnerFields({ businessForm }: BusinessOwnerFieldsProps) {
  const { hasError, inputClass, formData, handleTextChange, errors } = businessForm;

  return (
    <div className="field-row field-row-2">
      <div className="field-group">
        <label className={`field-label${hasError("businessOwner") ? " label-error" : ""}`} htmlFor="businessOwner">
          Business Owner <span className="required-star">*</span>
        </label>
        <input
          id="businessOwner"
          name="businessOwner"
          type="text"
          className={inputClass("businessOwner")}
          placeholder="Business Owner Name"
          value={formData.businessOwner}
          onChange={handleTextChange}
        />
        {hasError("businessOwner") && <span className="field-error-msg">{errors.businessOwner}</span>}
      </div>
      <div className="field-group">
        <label className={`field-label${hasError("businessName") ? " label-error" : ""}`} htmlFor="businessName">
          Business Name <span className="required-star">*</span>
        </label>
        <input
          id="businessName"
          name="businessName"
          type="text"
          className={inputClass("businessName")}
          placeholder="Business Name"
          value={formData.businessName}
          onChange={handleTextChange}
        />
        {hasError("businessName") && <span className="field-error-msg">{errors.businessName}</span>}
      </div>
    </div>
  );
}
