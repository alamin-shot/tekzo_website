import LeftFields from "@/Components/ReuseableComponent/Form/BusinessForm/LeftFields";
import { clickById } from "@/Components/ReuseableComponent/Form/BusinessForm/businessForm.helpers";
import type { useBusinessForm } from "@/Components/ReuseableComponent/Form/BusinessForm/hooks/useBusinessForm";

interface BusinessOwnerPanelProps {
  businessForm: ReturnType<typeof useBusinessForm>;
}

export default function BusinessOwnerPanel({ businessForm }: BusinessOwnerPanelProps) {
  const { uploadCardClass, hasError, handleFileChange, fileNames, errors } = businessForm;

  return (
    <div className="form-layout">
      {/* LEFT: Main fields */}
      <LeftFields businessForm={businessForm} />

      {/* RIGHT: File uploads */}
      <div className="form-upload-section">
        <p className="form-section-title" style={{ marginTop: 0 }}>
          Document Uploads
        </p>

        {[
          { name: "businessTradeLicense", label: "Business Trade License" },
          { name: "businessLogo", label: "Business Logo" },
          { name: "businessOwnerNid", label: "Business Owner NID" },
          { name: "businessOwnerPhoto", label: "Business Owner Photo" },
        ].map(({ name, label }) => (
          <div key={name}>
            <div className={uploadCardClass(name)}>
              <div className="upload-card-header">
                <span className={`upload-label${hasError(name) ? " upload-label-error" : ""}`}>
                  {label} <span className="required-star">*</span>
                </span>
                <span className="upload-limit">Max 2MB</span>
              </div>
              <div className="upload-controls">
                <label htmlFor={name}>
                  <span
                    className={`choose-file-btn${hasError(name) ? " btn-error" : ""}`}
                    role="button"
                    tabIndex={0}
                    onKeyDown={(e) => e.key === "Enter" && clickById(name)}
                  >
                    Choose file
                  </span>
                </label>
                <input id={name} name={name} type="file" accept="image/*,.pdf" className="hidden-file-input" onChange={handleFileChange} />
                <span className={`file-name-display${fileNames[name] ? " has-file" : hasError(name) ? " name-error" : ""}`}>{fileNames[name] || "No file chosen"}</span>
              </div>
            </div>
            {hasError(name) && (
              <span className="field-error-msg" style={{ marginTop: 5, display: "flex" }}>
                {errors[name]}
              </span>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
