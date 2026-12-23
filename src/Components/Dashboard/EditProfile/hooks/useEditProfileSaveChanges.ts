import clientFetchAPI from "@/utils/clientFetchAPI";
import { rec, errMessage } from "@/lib/json";
import type { useEditProfileState } from "@/Components/Dashboard/EditProfile/hooks/useEditProfileState";

interface UseEditProfileSaveChangesParams {
  editProfileState: ReturnType<typeof useEditProfileState>;
  profileImage: File | null;
}

export function useEditProfileSaveChanges({ editProfileState, profileImage }: UseEditProfileSaveChangesParams) {
  const { setSaveLoading, setSaveSuccess, setFieldErrors, formData, previewImage, router } = editProfileState;

  const handleSaveChanges = async () => {
    setSaveLoading(true);
    setSaveSuccess(false);
    setFieldErrors({});

    try {
      if (profileImage) {
        const form = new FormData();
        form.append("name", String(formData.name));
        form.append("date_of_birth", String(formData.birthday));
        form.append("gender", String(formData.gender));
        form.append("secondary_phone", String(formData.secondaryPhone || ""));
        form.append("address", String(formData.address || ""));
        form.append("profile_picture", profileImage);
        const response = await clientFetchAPI(
          "/customer/profile",
          "POST",
          form,
        );
        const updatedData = rec(response)?.data || response || {};
        const updatedProfilePicture =
          rec(updatedData)?.profile_picture || previewImage;
        window.dispatchEvent(
          new CustomEvent("userProfileUpdated", {
            detail: {
              name: rec(updatedData)?.name || formData.name,
              profile_picture: updatedProfilePicture,
            },
          }),
        );
        router.push("/dashboard/profile");
      } else {
        const response = await clientFetchAPI("/customer/profile", "POST", {
          name: formData.name,
          date_of_birth: formData.birthday,
          gender: formData.gender,
          secondary_phone: formData.secondaryPhone || null,
          address: formData.address || null,
        });
        const updatedData = rec(response)?.data || response || {};
        window.dispatchEvent(
          new CustomEvent("userProfileUpdated", {
            detail: {
              name: rec(updatedData)?.name || formData.name,
            },
          }),
        );
      }

      setSaveSuccess(true);
      setTimeout(() => setSaveSuccess(false), 3000);
    } catch (err) {
      const errs = rec(err)?.errors;
        if (errs && Object.keys(errs).length > 0) {
          setFieldErrors(errs);
      } else {
        setFieldErrors({ general: errMessage(err) || "Failed to save changes" });
      }
    } finally {
      setSaveLoading(false);
    }
  };

  return { handleSaveChanges };
}
