import { useState, useRef } from "react";
import { rec } from "@/lib/json";
import { useRouter } from "next/navigation";
import type { EditProfileForm } from "@/types/props/dashboard";

interface UseEditProfileStateParams {
  user: unknown;
}

export function useEditProfileState({ user }: UseEditProfileStateParams) {
  const [activeTab, setActiveTab] = useState<string | null>(null);
  const [step, setStep] = useState(1);
  const [imgError, setImgError] = useState(false);
  const [previewImage, setPreviewImage] = useState<unknown>(
    rec(user)?.profile_picture || "/profile-image.jpg",
  );
  const [dropdownPosition, setDropdownPosition] = useState("bottom");
  const [saveLoading, setSaveLoading] = useState(false);
  const [saveSuccess, setSaveSuccess] = useState(false);
  const [fieldErrors, setFieldErrors] = useState<unknown>({});
  const [profileImage, setProfileImage] = useState<File | null>(null);
  const [userData, setUserData] = useState<unknown>(user);
  const router = useRouter();

  const fileInputRef = useRef<HTMLInputElement>(null);
  const genderRef = useRef<HTMLDivElement>(null);

  const [formData, setFormData] = useState<EditProfileForm>({
    name: rec(user)?.name || "",
    birthday: rec(user)?.date_of_birth || "",
    gender: rec(user)?.gender || "male",
    secondaryPhone: rec(user)?.secondary_phone || "",
    address: rec(user)?.address || "",
  });

  return {
    activeTab, genderRef, setDropdownPosition, setActiveTab, setStep, setPreviewImage,
    setProfileImage, setImgError, setFieldErrors, fieldErrors, setSaveLoading,
    setSaveSuccess, profileImage, formData, previewImage, router, saveSuccess, saveLoading,
    fileInputRef, imgError, setFormData, step, userData, setUserData, dropdownPosition,
  };
}
