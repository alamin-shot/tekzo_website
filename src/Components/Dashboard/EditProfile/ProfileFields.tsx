import FullNameField from "@/Components/Dashboard/EditProfile/FullNameField";
import SecondaryPhoneField from "@/Components/Dashboard/EditProfile/SecondaryPhoneField";
import AddressField from "@/Components/Dashboard/EditProfile/AddressField";
import { SecurityField } from "@/Components/Dashboard/EditProfile/SecurityField";
import { rec } from "@/lib/json";
import { FiMail, FiLock } from "react-icons/fi";
import { VerificationWorkflow } from "@/Components/Dashboard/EditProfile/VerificationWorkflow";
import MobileSecurityField from "@/Components/Dashboard/EditProfile/MobileSecurityField";
import { PasswordWorkflow } from "@/Components/Dashboard/EditProfile/PasswordWorkflow";
import BirthdayField from "@/Components/Dashboard/EditProfile/BirthdayField";
import GenderField from "@/Components/Dashboard/EditProfile/GenderField";
import type { useEditProfile } from "@/Components/Dashboard/EditProfile/hooks/useEditProfile";

interface ProfileFieldsProps {
  editProfile: ReturnType<typeof useEditProfile>;
  user: unknown;
}

export default function ProfileFields({ editProfile, user }: ProfileFieldsProps) {
  const {
    fieldErrors, formData, setFormData, setFieldErrors, activeTab, handleTabToggle, step,
    setStep,
  } = editProfile;

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-y-7 gap-x-10">
      {/* Full Name */}
      <FullNameField
        fieldErrors={fieldErrors}
        formData={formData}
        setFormData={setFormData}
        setFieldErrors={setFieldErrors}
      />

      {/* Secondary Phone (UPD-004) */}
      <SecondaryPhoneField
        fieldErrors={fieldErrors}
        formData={formData}
        setFormData={setFormData}
        setFieldErrors={setFieldErrors}
      />

      {/* Address (UPD-004) */}
      <AddressField
        fieldErrors={fieldErrors}
        formData={formData}
        setFormData={setFormData}
        setFieldErrors={setFieldErrors}
      />

      {/* Email */}
      <SecurityField
        label="Email Address"
        value={rec(user)?.email || ""}
        icon={<FiMail size={18} />}
        isExpanded={activeTab === "email"}
        onToggle={() => handleTabToggle("email")}
      >
        <VerificationWorkflow
          placeholder="mail@example.com"
          type="email"
          step={step}
          setStep={setStep}
        />
      </SecurityField>

      {/* Mobile */}
      <MobileSecurityField editProfile={editProfile} />

      {/* Password */}
      <SecurityField
        label="Password"
        value="••••••••••••"
        icon={<FiLock size={18} />}
        isExpanded={activeTab === "password"}
        onToggle={() => handleTabToggle("password")}
      >
        <PasswordWorkflow step={step} setStep={setStep} />
      </SecurityField>

      {/* Birthday */}
      <BirthdayField
        fieldErrors={fieldErrors}
        formData={formData}
        setFormData={setFormData}
        setFieldErrors={setFieldErrors}
      />

      {/* Gender */}
      <GenderField editProfile={editProfile} />
    </div>
  );
}
