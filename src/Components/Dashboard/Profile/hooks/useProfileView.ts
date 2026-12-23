import { useState, useRef } from "react";
import clientFetchAPI from "@/utils/clientFetchAPI";
import { rec } from "@/lib/json";

interface UseProfileViewParams {
  initialUser: unknown;
}

export function useProfileView({ initialUser }: UseProfileViewParams) {
  const [user, setUser] = useState<unknown>(initialUser);
  // UPD-002: re-read GET /customer/profile (e.g. after verifying the phone)
  const refreshProfile = async () => {
    try {
      const res = await clientFetchAPI("/customer/profile", "GET");
      const fresh = rec(res)?.data;
      if (fresh) {
        setUser(fresh);
        window.dispatchEvent(new CustomEvent("userProfileUpdated", { detail: fresh }));
      }
    } catch (err) {
      console.error("Profile refresh failed:", err);
    }
  };
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [activeTab, setActiveTab] = useState<string | null>(null);
  const [step, setStep] = useState(1);
  const [imgError, setImgError] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleTabToggle = (tabName: string) => {
    setActiveTab(activeTab === tabName ? null : tabName);
    setStep(1);
  };

  const sharedAvatarProps = {
    profilePicture: rec(user)?.profile_picture,
    imgError,
    onError: () => setImgError(true),
  };

  return {
    isModalOpen, setIsModalOpen, sharedAvatarProps, user, fileInputRef, handleTabToggle,
    activeTab, step, setStep, refreshProfile,
  };
}
