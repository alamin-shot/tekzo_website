import type { useBusinessForm } from "@/Components/ReuseableComponent/Form/BusinessForm/hooks/useBusinessForm";

type SuccessPopupSectionProps = Pick<ReturnType<typeof useBusinessForm>, "handleClosePopup"> & {
  title: string;
};

export default function SuccessPopupSection({ handleClosePopup, title }: SuccessPopupSectionProps) {
  return (
    <div className="popup-overlay" onClick={(e) => e.target === e.currentTarget && handleClosePopup()}>
      <div className="popup-modal" role="dialog" aria-modal="true" aria-labelledby="popup-title">
        <button className="popup-close-btn" onClick={handleClosePopup} aria-label="Close">
          ✕
        </button>
        <div className="popup-success-ring">
          <svg className="popup-checkmark" viewBox="0 0 52 52" xmlns="http://www.w3.org/2000/svg">
            <circle className="popup-checkmark-circle" cx="26" cy="26" r="25" />
            <path className="popup-checkmark-tick" d="M14 27l9 9 16-18" />
          </svg>
        </div>
        <h2 className="popup-title" id="popup-title">
          Application Submitted!
        </h2>
        <p className="popup-subtitle">
          Your {title} application has been received.
          <br />
          Our team will review it and get back to you shortly.
        </p>

        <button className="popup-action-btn" onClick={handleClosePopup}>
          Done
        </button>
      </div>
    </div>
  );
}
