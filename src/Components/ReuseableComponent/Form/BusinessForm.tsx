import { businessFormStyles } from "@/Components/ReuseableComponent/Form/BusinessForm/styles";
import type { BusinessFormProps } from "@/types/props/content";
import { useBusinessForm } from "@/Components/ReuseableComponent/Form/BusinessForm/hooks/useBusinessForm";
import SuccessPopupSection from "@/Components/ReuseableComponent/Form/BusinessForm/SuccessPopupSection";
import BusinessOwnerBody from "@/Components/ReuseableComponent/Form/BusinessForm/BusinessOwnerBody";

export default function BusinessForm({ title, setData }: BusinessFormProps) {
  const businessForm = useBusinessForm({ setData });
  const { showSuccessPopup, handleClosePopup } = businessForm;

  return (
    <div className="form-page-wrapper">
      <style>{businessFormStyles}</style>

      <BusinessOwnerBody businessForm={businessForm} title={title} />

      {/* Success popup */}
      {showSuccessPopup && (
        <SuccessPopupSection handleClosePopup={handleClosePopup} title={title} />
      )}
    </div>
  );
}
