"use client";
import Link from "next/link";
import {
  FiCheckCircle,
  FiChevronLeft,
  FiSave
} from "react-icons/fi";
import type { EditProfileProps } from "@/types/props/dashboard";
import { FieldError } from "@/Components/Dashboard/EditProfile/FieldError";
import { useEditProfile } from "@/Components/Dashboard/EditProfile/hooks/useEditProfile";
import ProfileForm from "@/Components/Dashboard/EditProfile/ProfileForm";

export default function EditProfile({ user }: EditProfileProps) {
  const editProfile = useEditProfile({ user });
  const { saveSuccess, handleSaveChanges, saveLoading, fieldErrors } = editProfile;

  return (
    <div className="w-full space-y-6 sm:space-y-8 animate-in fade-in-50 duration-300">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-slate-200/80 dark:border-white/10">
        <div className="flex items-center gap-3">
          <Link
            href="/dashboard/profile"
            className="p-2 hover:bg-slate-100 dark:hover:bg-white/5 rounded-xl transition-colors text-slate-500 dark:text-slate-400 cursor-pointer"
          >
            <FiChevronLeft size={22} />
          </Link>
          <div>
            <h1 className="text-xl lg:text-2xl font-bold text-slate-900 dark:text-white tracking-tight">
              Edit Profile
            </h1>
            <p className="text-xs lg:text-sm text-slate-500 dark:text-slate-400 mt-0.5">
              Update personal identity, avatar image, and credentials
            </p>
          </div>
        </div>

        {/* Save button */}
        <div className="flex flex-col sm:items-end gap-1">
          {saveSuccess && (
            <span className="text-xs text-emerald-600 dark:text-emerald-400 font-bold inline-flex items-center gap-1">
              <FiCheckCircle className="w-3.5 h-3.5" /> Saved successfully!
            </span>
          )}
          <button
            onClick={handleSaveChanges}
            disabled={saveLoading}
            className="dash-btn dash-btn-primary inline-flex items-center justify-center gap-2 px-5 py-2.5 text-xs w-fit"
          >
            {saveLoading ? (
              <span className="inline-flex items-center gap-2">
                <span className="w-3.5 h-3.5 border-2 border-white dark:border-slate-900 border-t-transparent rounded-full animate-spin" />
                Saving...
              </span>
            ) : saveSuccess ? (
              <>
                <FiCheckCircle size={15} /> Saved!
              </>
            ) : (
              <>
                <FiSave size={15} /> Save Changes
              </>
            )}
          </button>
          <FieldError errors={fieldErrors} field="general" />
        </div>
      </div>

      <ProfileForm editProfile={editProfile} user={user} />
    </div>
  );
}

