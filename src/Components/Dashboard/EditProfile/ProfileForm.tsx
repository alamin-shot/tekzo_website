import Image from "next/image";
import { anyHostImage } from "@/helpers/media";
import { FiUser, FiCamera } from "react-icons/fi";
import { FieldError } from "@/Components/Dashboard/EditProfile/FieldError";
import { Sparkles } from "lucide-react";
import ProfileFields from "@/Components/Dashboard/EditProfile/ProfileFields";
import type { useEditProfile } from "@/hooks/Dashboard/EditProfile/useEditProfile";

interface ProfileFormProps {
  editProfile: ReturnType<typeof useEditProfile>;
  user: unknown;
}

export default function ProfileForm({ editProfile, user }: ProfileFormProps) {
  const {
    fileInputRef, imgError, previewImage, setImgError, handleImageChange, fieldErrors,
  } = editProfile;

  return (
    <div className="space-y-6">
      {/* Avatar Section */}
      <section className="bg-white dark:bg-[#0f182c] rounded-3xl border border-slate-200/80 dark:border-white/[0.08] shadow-xs p-6 lg:p-8 flex flex-col sm:flex-row items-center gap-8">
        <div className="flex flex-col items-center gap-2">
          <div
            className="relative group shrink-0 cursor-pointer"
            onClick={() => fileInputRef.current?.click()}
            title="Click to change photo"
          >
            <div className="w-32 h-32 rounded-full overflow-hidden border-4 border-white dark:border-slate-800 shadow-md bg-slate-100 dark:bg-white/5 flex items-center justify-center ring-4 ring-slate-100 dark:ring-white/[0.06]">
              {!imgError ? (
                <Image
                  {...anyHostImage(previewImage)}
                  alt="Preview avatar"
                  width={128}
                  height={128}
                  className="w-full h-full object-cover object-center transition-transform duration-500 group-hover:scale-105"
                  onError={() => setImgError(true)}
                />
              ) : (
                <div className="bg-slate-200 dark:bg-white/10 w-full h-full flex items-center justify-center text-slate-400 dark:text-slate-500">
                  <FiUser size={40} />
                </div>
              )}
            </div>
            <div className="absolute inset-0 bg-black/50 backdrop-blur-[2px] rounded-full flex flex-col items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
              <FiCamera size={24} className="text-white mb-1" />
              <span className="text-[9px] font-bold text-white uppercase tracking-wider">
                Change
              </span>
            </div>
            <input
              type="file"
              ref={fileInputRef}
              className="hidden"
              accept="image/*"
              onChange={handleImageChange}
            />
          </div>
          <FieldError errors={fieldErrors} field="profile_picture" />
        </div>
        <div className="text-center sm:text-left flex-1">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-slate-100 dark:bg-white/[0.06] text-[11px] font-bold text-slate-600 dark:text-slate-300 mb-2">
            <Sparkles className="w-3 h-3 text-dash-accent-strong" />
            <span>Avatar Media</span>
          </div>
          <h2 className="text-xl font-bold text-slate-900 dark:text-white tracking-tight">
            Profile Photo
          </h2>
          <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-1 max-w-md leading-relaxed">
            Upload a crisp JPEG or PNG image. It displays across your purchases, verified reviews, and customer care communications.
          </p>
        </div>
      </section>

      {/* General Info Section */}
      <section className="bg-white dark:bg-[#0f182c] rounded-3xl border border-slate-200/80 dark:border-white/[0.08] shadow-xs p-6 lg:p-8">
        <h3 className="text-base font-bold text-slate-900 dark:text-white mb-7 pb-3 border-b border-slate-100 dark:border-white/[0.06]">
          General Information
        </h3>
        <ProfileFields editProfile={editProfile} user={user} />
      </section>
    </div>
  );
}
