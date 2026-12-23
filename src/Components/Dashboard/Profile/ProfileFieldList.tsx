import { ProfileField } from "@/Components/Dashboard/Profile/ProfileField";
import { FiUser, FiMail, FiPhone, FiLock, FiCalendar } from "react-icons/fi";
import { rec, requireString, fieldsOf } from "@/lib/json";
import { EmailVerificationWorkflow } from "@/Components/Dashboard/Profile/EmailVerificationWorkflow";
import PhoneVerifyInline from "@/Components/Dashboard/Profile/PhoneVerifyInline";
import { PhoneVerificationWorkflow } from "@/Components/Dashboard/Profile/PhoneVerificationWorkflow";
import { PasswordWorkflow } from "@/Components/Dashboard/Profile/PasswordWorkflow";
import { PiGenderIntersexLight } from "react-icons/pi";
import type { useProfileView } from "@/Components/Dashboard/Profile/hooks/useProfileView";

interface ProfileFieldListProps {
  profileView: ReturnType<typeof useProfileView>;
}

export default function ProfileFieldList({ profileView }: ProfileFieldListProps) {
  const { user, handleTabToggle, activeTab, step, setStep, refreshProfile } = profileView;

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-y-7 gap-x-10">
      <ProfileField
        icon={<FiUser />}
        label="Full Name"
        value={rec(user)?.name || "—"}
      />

      <ProfileField
        icon={<FiMail />}
        label="Email Address"
        value={rec(user)?.email || "—"}
        isVerified={rec(user)?.is_email_verified}
        onAction={() => handleTabToggle("email")}
        isExpanded={activeTab === "email"}
      >
        <EmailVerificationWorkflow
          user={user}
          step={step}
          setStep={setStep}
        />
      </ProfileField>

      <ProfileField
        icon={<FiPhone />}
        label="Mobile Number"
        value={rec(user)?.phone || "—"}
        isVerified={rec(user)?.is_phone_verified}
        extra={
          <PhoneVerifyInline
            phone={rec(user)?.phone}
            verified={rec(user)?.is_phone_verified === true}
            verifiedAt={rec(user)?.phone_verified_at}
            onVerified={refreshProfile}
          />
        }
        onAction={() => handleTabToggle("mobile")}
        isExpanded={activeTab === "mobile"}
      >
        <PhoneVerificationWorkflow
          user={user}
          step={step}
          setStep={setStep}
        />
      </ProfileField>

      <ProfileField
        icon={<FiLock />}
        label="Security Password"
        value="••••••••••••"
        onAction={() => handleTabToggle("password")}
        isExpanded={activeTab === "password"}
      >
        <PasswordWorkflow user={user} step={step} setStep={setStep} />
      </ProfileField>

      <ProfileField
        icon={<FiCalendar />}
        label="Date of Birth"
        value={rec(user)?.date_of_birth || "—"}
      />
      <ProfileField
        icon={<PiGenderIntersexLight size={20} />}
        label="Gender"
        value={
          rec(user)?.gender
            ? requireString(fieldsOf(user).gender).charAt(0).toUpperCase() + requireString(fieldsOf(user).gender).slice(1)
            : "—"
        }
      />
      <ProfileField
        icon={<FiPhone />}
        label="Secondary Phone"
        value={rec(user)?.secondary_phone || "—"}
      />
      <ProfileField
        icon={<FiUser />}
        label="Address"
        value={rec(user)?.address || "—"}
      />
    </div>
  );
}
