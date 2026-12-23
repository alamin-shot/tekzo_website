import BusinessOwnerFields from "@/Components/ReuseableComponent/Form/BusinessForm/BusinessOwnerFields";
import PrimaryPhoneFields from "@/Components/ReuseableComponent/Form/BusinessForm/PrimaryPhoneFields";
import TradeLicenseNumberFields from "@/Components/ReuseableComponent/Form/BusinessForm/TradeLicenseNumberFields";
import type { useBusinessForm } from "@/Components/ReuseableComponent/Form/BusinessForm/hooks/useBusinessForm";

interface LeftFieldsProps {
  businessForm: ReturnType<typeof useBusinessForm>;
}

export default function LeftFields({ businessForm }: LeftFieldsProps) {
  const { hasError, inputClass, formData, handleTextChange, errors } = businessForm;

  return (
    <div className="form-main-section">
      <p className="form-section-title">Business Information</p>

      <BusinessOwnerFields businessForm={businessForm} />

      <PrimaryPhoneFields businessForm={businessForm} />

      <hr className="form-divider" />
      <p className="form-section-title">Business / Shop Address</p>

      <div className="field-row field-row-2">
        <div className="field-group">
          <label className={`field-label${hasError("district") ? " label-error" : ""}`} htmlFor="district">
            District <span className="required-star">*</span>
          </label>
          <input id="district" name="district" type="text" className={inputClass("district")} placeholder="Select a district..." value={formData.district} onChange={handleTextChange} />
          {hasError("district") && <span className="field-error-msg">{errors.district}</span>}
        </div>
        <div className="field-group">
          <label className={`field-label${hasError("upazila") ? " label-error" : ""}`} htmlFor="upazila">
            Upazila / Area <span className="required-star">*</span>
          </label>
          <input id="upazila" name="upazila" type="text" className={inputClass("upazila")} placeholder="Select an area..." value={formData.upazila} onChange={handleTextChange} />
          {hasError("upazila") && <span className="field-error-msg">{errors.upazila}</span>}
        </div>
      </div>

      <div className="field-row field-row-2">
        <div className="field-group">
          <label className={`field-label${hasError("thana") ? " label-error" : ""}`} htmlFor="thana">
            Thana <span className="required-star">*</span>
          </label>
          <input id="thana" name="thana" type="text" className={inputClass("thana")} placeholder="Thana" value={formData.thana} onChange={handleTextChange} />
          {hasError("thana") && <span className="field-error-msg">{errors.thana}</span>}
        </div>
        <div className="field-group">
          <label className={`field-label${hasError("postcode") ? " label-error" : ""}`} htmlFor="postcode">
            Postcode <span className="required-star">*</span>
          </label>
          <input id="postcode" name="postcode" type="text" className={inputClass("postcode")} placeholder="Postcode" value={formData.postcode} onChange={handleTextChange} />
          {hasError("postcode") && <span className="field-error-msg">{errors.postcode}</span>}
        </div>
      </div>

      <div className="field-group full-width-input">
        <label className={`field-label${hasError("streetAddress") ? " label-error" : ""}`} htmlFor="streetAddress">
          Street Address <span className="required-star">*</span>
        </label>
        <input
          id="streetAddress"
          name="streetAddress"
          type="text"
          className={inputClass("streetAddress")}
          placeholder="Street Address"
          value={formData.streetAddress}
          onChange={handleTextChange}
        />
        {hasError("streetAddress") && <span className="field-error-msg">{errors.streetAddress}</span>}
      </div>

      <hr className="form-divider" />
      <p className="form-section-title">License & Platform</p>

      <TradeLicenseNumberFields businessForm={businessForm} />
    </div>
  );
}
