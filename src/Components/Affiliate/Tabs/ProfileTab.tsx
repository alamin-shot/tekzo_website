"use client";

import { useProfileTab } from "@/Components/Affiliate/Tabs/ProfileTab/hooks/useProfileTab";
import ProfileTabHeader from "@/Components/Affiliate/Tabs/ProfileTab/ProfileTabHeader";
import RightColumnFields from "@/Components/Affiliate/Tabs/ProfileTab/RightColumnFields";
import LeftColumnFields from "@/Components/Affiliate/Tabs/ProfileTab/LeftColumnFields";

export default function ProfileTab() {
  const profileTab = useProfileTab();
  const { handleSaveSubmit } = profileTab;

  return (
    <div className="space-y-6 animate-in fade-in-50 duration-200">
      {/* 1. HEADER & PARTNER PROFILE HERO */}
      <ProfileTabHeader profileTab={profileTab} />

      {/* 2. PROFILE DETAILS FORM (iOS SETTINGS STYLE) */}
      <form onSubmit={handleSaveSubmit} className="space-y-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Left Column: Personal & Contact Information */}
          <LeftColumnFields profileTab={profileTab} />

          {/* Right Column: Audience & Channels */}
          <RightColumnFields profileTab={profileTab} />
        </div>
      </form>
    </div>
  );
}
