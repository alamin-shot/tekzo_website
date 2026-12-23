"use client";
import Link from "next/link";
import {
  FiEdit3
} from "react-icons/fi";
import type { ProfileViewProps } from "@/types/props/dashboard";
import { useProfileView } from "@/Components/Dashboard/Profile/hooks/useProfileView";
import ProfileImageModal from "@/Components/Dashboard/Profile/ProfileImageModal";
import ProfileContent from "@/Components/Dashboard/Profile/ProfileContent";

export default function ProfileView({ user: initialUser }: ProfileViewProps) {
  const profileView = useProfileView({ initialUser });
  const { user } = profileView;

  return (
    <div className="w-full space-y-6 sm:space-y-8 animate-in fade-in-50 duration-300">
      {/* Profile Image Modal */}
      <ProfileImageModal profileView={profileView} />

      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-slate-200/80 dark:border-white/10">
        <div>
          <h1 className="text-xl lg:text-2xl font-bold text-slate-900 dark:text-white tracking-tight">
            Account Profile
          </h1>
          <p className="text-xs lg:text-sm text-slate-500 dark:text-slate-400 mt-0.5">
            Manage your personal profile, credentials, and verification status
          </p>
        </div>
        <Link
          href="/dashboard/edit-profile"
          className="dash-btn dash-btn-primary inline-flex items-center justify-center gap-2 px-5 py-2.5 text-xs w-fit"
        >
          <FiEdit3 size={14} />
          <span>Edit Profile</span>
        </Link>
      </div>

      <ProfileContent profileView={profileView} />
    </div>
  );
}

