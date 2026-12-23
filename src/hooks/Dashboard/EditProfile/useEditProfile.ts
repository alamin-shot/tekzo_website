import { useEditProfileState } from "@/hooks/Dashboard/EditProfile/useEditProfileState";
import { useEditProfileImageChange } from "@/hooks/Dashboard/EditProfile/useEditProfileImageChange";
import { useEditProfileSaveChanges } from "@/hooks/Dashboard/EditProfile/useEditProfileSaveChanges";

interface UseEditProfileParams {
  user: unknown;
}

export function useEditProfile({ user }: UseEditProfileParams) {
  const editProfileState = useEditProfileState({ user });
  const {
    activeTab, genderRef, setActiveTab, setStep, setImgError, setFieldErrors, fieldErrors,
    profileImage, formData, previewImage, saveSuccess, saveLoading, fileInputRef, imgError,
    setFormData, step, userData, setUserData, dropdownPosition,
  } = editProfileState;

  const { handleImageChange, handleTabToggle } = useEditProfileImageChange({ editProfileState });

  const { handleSaveChanges } = useEditProfileSaveChanges({ editProfileState, profileImage });

  return {
    saveSuccess, handleSaveChanges, saveLoading, fieldErrors, fileInputRef, imgError,
    previewImage, setImgError, handleImageChange, formData, setFormData, setFieldErrors,
    activeTab, handleTabToggle, step, setStep, userData, setUserData, setActiveTab,
    genderRef, dropdownPosition,
  };
}
