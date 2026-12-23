import { useEffect, type ChangeEvent } from "react";
import type { useEditProfileState } from "@/Components/Dashboard/EditProfile/hooks/useEditProfileState";

interface UseEditProfileImageChangeParams {
  editProfileState: ReturnType<typeof useEditProfileState>;
}

export function useEditProfileImageChange({ editProfileState }: UseEditProfileImageChangeParams) {
  const {
    activeTab, genderRef, setDropdownPosition, setActiveTab, setStep, setPreviewImage,
    setProfileImage, setImgError, setFieldErrors, fieldErrors,
  } = editProfileState;

  useEffect(() => {
    if (activeTab === "gender" && genderRef.current) {
      const rect = genderRef.current.getBoundingClientRect();
      const spaceBelow = window.innerHeight - rect.bottom;
      setDropdownPosition(spaceBelow < 200 ? "top" : "bottom");
    }
  }, [activeTab, genderRef, setDropdownPosition]);

  const handleTabToggle = (tabName: string) => {
    setActiveTab(activeTab === tabName ? null : tabName);
    setStep(1);
  };

  const handleImageChange = (e: ChangeEvent<HTMLInputElement>) => {
    // `e.target.files[0]` threw for a null FileList
    const files = e.target.files;
    if (files === null) throw new TypeError("Cannot read properties of null (reading '0')");
    const file = files[0];
    if (file && file.type.startsWith("image/")) {
      setPreviewImage(URL.createObjectURL(file));
      setProfileImage(file);
      setImgError(false);
      setFieldErrors({ ...Object.assign({}, fieldErrors), profile_picture: null });
    }
  };

  return { handleImageChange, handleTabToggle };
}
