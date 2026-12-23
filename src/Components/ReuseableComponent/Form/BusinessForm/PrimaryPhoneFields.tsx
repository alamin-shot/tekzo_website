import type { useBusinessForm } from "@/Components/ReuseableComponent/Form/BusinessForm/hooks/useBusinessForm";

interface PrimaryPhoneFieldsProps {
  businessForm: ReturnType<typeof useBusinessForm>;
}

export default function PrimaryPhoneFields({ businessForm }: PrimaryPhoneFieldsProps) {
  const { hasError, inputClass, formData, handleTextChange, errors } = businessForm;

  return (
    <div className="field-row field-row-3">
      <div className="field-group">
        <label className={`field-label${hasError("primaryPhone") ? " label-error" : ""}`} htmlFor="primaryPhone">
          Primary Phone <span className="required-star">*</span>
        </label>
        <input
          id="primaryPhone"
          name="primaryPhone"
          type="tel"
          className={inputClass("primaryPhone")}
          placeholder="Primary Phone"
          value={formData.primaryPhone}
          onChange={handleTextChange}
        />
        {hasError("primaryPhone") && <span className="field-error-msg">{errors.primaryPhone}</span>}
      </div>
      <div className="field-group">
        <label className={`field-label${hasError("secondaryPhone") ? " label-error" : ""}`} htmlFor="secondaryPhone">
          Secondary Phone <span className="required-star">*</span>
        </label>
        <input
          id="secondaryPhone"
          name="secondaryPhone"
          type="tel"
          className={inputClass("secondaryPhone")}
          placeholder="Secondary Phone"
          value={formData.secondaryPhone}
          onChange={handleTextChange}
        />
        {hasError("secondaryPhone") && <span className="field-error-msg">{errors.secondaryPhone}</span>}
      </div>
      <div className="field-group">
        <label className={`field-label${hasError("email") ? " label-error" : ""}`} htmlFor="email">
          Email <span className="required-star">*</span>
        </label>
        <input id="email" name="email" type="email" className={inputClass("email")} placeholder="Email" value={formData.email} onChange={handleTextChange} />
        {hasError("email") && <span className="field-error-msg">{errors.email}</span>}
      </div>
    </div>
  );
}
