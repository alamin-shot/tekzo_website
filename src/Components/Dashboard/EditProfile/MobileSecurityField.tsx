import { SecurityField } from "@/Components/Dashboard/EditProfile/SecurityField";
import { rec } from "@/lib/json";
import { FiPhone } from "react-icons/fi";
import { VerificationWorkflow } from "@/Components/Dashboard/EditProfile/VerificationWorkflow";
import type { useEditProfile } from "@/Components/Dashboard/EditProfile/hooks/useEditProfile";

interface MobileSecurityFieldProps {
  editProfile: ReturnType<typeof useEditProfile>;
}

export default function MobileSecurityField({ editProfile }: MobileSecurityFieldProps) {
  const {
    userData, activeTab, handleTabToggle, step, setStep, setUserData, setActiveTab,
  } = editProfile;

  return (
    <SecurityField
      label="Mobile Number"
      value={rec(userData)?.phone || ""}
      icon={<FiPhone size={18} />}
      isExpanded={activeTab === "mobile"}
      onToggle={() => handleTabToggle("mobile")}
    >
      <VerificationWorkflow
        placeholder="+880 1XXX XXXXXX"
        type="tel"
        step={step}
        setStep={setStep}
        onPhoneUpdate={(newPhone: string) => {
          setUserData({ ...Object.assign({}, userData), phone: newPhone });
          setActiveTab(null);
          setStep(1);
        }}
      />
    </SecurityField>
  );
}
