"use client";
import type { FormEvent, MouseEvent } from "react";

import React, { useState } from "react";
import { useAffiliate } from "@/context/AffiliateContext";
import {
  User,
  Mail,
  Phone,
  Globe,
  Youtube,
  ShieldCheck,
  Edit2,
  Check,
  X,
  Loader2,
  Bell,
  Building,
  Award,
  Sparkles,
  Lock,
} from "lucide-react";

export default function ProfileTab() {
  const { profile, updateProfile, theme } = useAffiliate();
  const isLight = theme === "light";

  const [isEditing, setIsEditing] = useState(false);
  const [loading, setLoading] = useState(false);

  // Form Fields State
  const [name, setName] = useState(profile.name);
  const [email, setEmail] = useState(profile.email);
  const [phone, setPhone] = useState(profile.phone);
  const [website, setWebsite] = useState(profile.website || "");
  const [socialChannel, setSocialChannel] = useState(profile.socialChannel || "");
  const [niche, setNiche] = useState(profile.niche || "");
  const [companyName, setCompanyName] = useState(profile.companyName || "");
  const [taxId, setTaxId] = useState(profile.taxId || "");
  const [notifications, setNotifications] = useState(profile.notifications || {});

  const handleStartEdit = () => {
    setName(profile.name);
    setEmail(profile.email);
    setPhone(profile.phone);
    setWebsite(profile.website || "");
    setSocialChannel(profile.socialChannel || "");
    setNiche(profile.niche || "");
    setCompanyName(profile.companyName || "");
    setTaxId(profile.taxId || "");
    setNotifications(profile.notifications || {});
    setIsEditing(true);
  };

  const handleCancelEdit = () => {
    setIsEditing(false);
  };

  const handleSaveSubmit = async (e: FormEvent<HTMLFormElement> | MouseEvent<HTMLButtonElement>) => {
    e.preventDefault();
    setLoading(true);
    try {
      await updateProfile({
        name,
        email,
        phone,
        website,
        socialChannel,
        niche,
        companyName,
        taxId,
        notifications,
      });
      setIsEditing(false);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-6 animate-in fade-in-50 duration-200">
      {/* 1. HEADER & PARTNER PROFILE HERO */}
      <div className={`rounded-3xl border p-6 relative overflow-hidden ${
        isLight ? "bg-white border-slate-200 shadow-[0_1px_3px_rgba(0,0,0,0.04)]" : "bg-dash-card border-dash-border shadow-xs"
      }`}>
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 relative z-10">
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 rounded-2xl bg-gradient-to-tr from-sky-500 via-blue-600 to-indigo-600 text-white flex items-center justify-center font-black text-xl shadow-[0_4px_20px_rgba(56,189,248,0.35)] ios-squircle">
              {profile?.name
                ? profile.name
                    .split(" ")
                    .map((n) => n[0])
                    .join("")
                    .slice(0, 2)
                : "AP"}
            </div>
            <div>
              <div className="flex items-center gap-2 mb-1">
                <h2 className={`text-xl font-black ${isLight ? "text-slate-900" : "text-dash-text-primary"}`}>
                  {profile?.name}
                </h2>
                <span className={`text-[10px] font-extrabold uppercase px-2.5 py-0.5 rounded-full border ${
                  isLight ? "bg-sky-50 text-sky-700 border-sky-200" : "bg-sky-500/15 text-sky-400 border-sky-500/30"
                }`}>
                  {profile?.tier}
                </span>
              </div>
              <p className={`text-xs ${isLight ? "text-slate-500" : "text-dash-text-muted"}`}>
                Partner ID: <span className={`font-mono font-bold ${isLight ? "text-slate-900" : "text-dash-text-primary"}`}>{profile?.id}</span> • Member since {profile?.joinedDate || "Jan 2026"}
              </p>
            </div>
          </div>

          {!isEditing ? (
            <button
              type="button"
              onClick={handleStartEdit}
              className="px-4 py-2.5 rounded-xl bg-gradient-to-r from-blue-600 to-sky-500 hover:from-blue-500 hover:to-sky-400 text-white text-xs font-bold transition flex items-center gap-1.5 cursor-pointer shadow-lg self-start sm:self-auto"
            >
              <Edit2 className="w-4 h-4" />
              <span>Edit Profile</span>
            </button>
          ) : (
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={handleCancelEdit}
                className={`px-3.5 py-2 rounded-xl border text-xs font-semibold cursor-pointer transition ${
                  isLight
                    ? "bg-slate-100 hover:bg-slate-200 border-slate-200 text-slate-700"
                    : "bg-dash-surface border-dash-border text-dash-text-secondary"
                }`}
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={handleSaveSubmit}
                disabled={loading}
                className="px-4 py-2 rounded-xl bg-gradient-to-r from-emerald-600 to-teal-500 hover:from-emerald-500 hover:to-teal-400 text-white text-xs font-bold transition flex items-center gap-1.5 cursor-pointer shadow-lg"
              >
                {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : <Check className="w-4 h-4" />}
                <span>Save Changes</span>
              </button>
            </div>
          )}
        </div>
      </div>

      {/* 2. PROFILE DETAILS FORM (iOS SETTINGS STYLE) */}
      <form onSubmit={handleSaveSubmit} className="space-y-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Left Column: Personal & Contact Information */}
          <div className={`rounded-3xl border p-6 space-y-4 ${
            isLight ? "bg-white border-slate-200 shadow-[0_1px_3px_rgba(0,0,0,0.04)]" : "bg-dash-card border-dash-border shadow-xs"
          }`}>
            <h3 className={`text-sm font-bold flex items-center gap-2 ${
              isLight ? "text-slate-900" : "text-dash-text-primary"
            }`}>
              <User className={`w-4 h-4 ${isLight ? "text-sky-600" : "text-sky-400"}`} />
              <span>Contact & Identity Details</span>
            </h3>

            <div className="space-y-3.5 text-xs">
              <div>
                <label className={`block font-semibold mb-1 ${isLight ? "text-slate-700" : "text-dash-text-secondary"}`}>
                  Full Legal Name
                </label>
                <input
                  type="text"
                  disabled={!isEditing}
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className={`w-full px-3 py-2 rounded-xl border disabled:opacity-75 focus:outline-none transition ${
                    isLight
                      ? "bg-slate-50 border-slate-200 text-slate-900 placeholder:text-slate-400 focus:border-sky-500"
                      : "bg-dash-surface border-dash-border text-dash-text-primary focus:border-dash-border-focus"
                  }`}
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className={`block font-semibold mb-1 ${isLight ? "text-slate-700" : "text-dash-text-secondary"}`}>
                    Contact Email
                  </label>
                  <input
                    type="email"
                    disabled={!isEditing}
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className={`w-full px-3 py-2 rounded-xl border disabled:opacity-75 focus:outline-none transition ${
                      isLight
                        ? "bg-slate-50 border-slate-200 text-slate-900 placeholder:text-slate-400 focus:border-sky-500"
                        : "bg-dash-surface border-dash-border text-dash-text-primary focus:border-dash-border-focus"
                    }`}
                  />
                </div>
                <div>
                  <label className={`block font-semibold mb-1 ${isLight ? "text-slate-700" : "text-dash-text-secondary"}`}>
                    Phone / WhatsApp
                  </label>
                  <input
                    type="tel"
                    disabled={!isEditing}
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className={`w-full px-3 py-2 rounded-xl border disabled:opacity-75 focus:outline-none transition ${
                      isLight
                        ? "bg-slate-50 border-slate-200 text-slate-900 placeholder:text-slate-400 focus:border-sky-500"
                        : "bg-dash-surface border-dash-border text-dash-text-primary focus:border-dash-border-focus"
                    }`}
                  />
                </div>
              </div>

              <div>
                <label className={`block font-semibold mb-1 ${isLight ? "text-slate-700" : "text-dash-text-secondary"}`}>
                  Company / Organization (Optional)
                </label>
                <input
                  type="text"
                  disabled={!isEditing}
                  value={companyName}
                  onChange={(e) => setCompanyName(e.target.value)}
                  placeholder="e.g. Tech Studio Media BD"
                  className={`w-full px-3 py-2 rounded-xl border disabled:opacity-75 focus:outline-none transition ${
                    isLight
                      ? "bg-slate-50 border-slate-200 text-slate-900 placeholder:text-slate-400 focus:border-sky-500"
                      : "bg-dash-surface border-dash-border text-dash-text-primary focus:border-dash-border-focus"
                  }`}
                />
              </div>

              <div>
                <label className={`block font-semibold mb-1 ${isLight ? "text-slate-700" : "text-dash-text-secondary"}`}>
                  National ID / Tax Identifier (Optional)
                </label>
                <input
                  type="text"
                  disabled={!isEditing}
                  value={taxId}
                  onChange={(e) => setTaxId(e.target.value)}
                  placeholder="NID / TIN number"
                  className={`w-full px-3 py-2 rounded-xl border font-mono disabled:opacity-75 focus:outline-none transition ${
                    isLight
                      ? "bg-slate-50 border-slate-200 text-slate-900 placeholder:text-slate-400 focus:border-sky-500"
                      : "bg-dash-surface border-dash-border text-dash-text-primary focus:border-dash-border-focus"
                  }`}
                />
              </div>
            </div>
          </div>

          {/* Right Column: Audience & Channels */}
          <div className={`rounded-3xl border p-6 space-y-4 ${
            isLight ? "bg-white border-slate-200 shadow-[0_1px_3px_rgba(0,0,0,0.04)]" : "bg-dash-card border-dash-border shadow-xs"
          }`}>
            <h3 className={`text-sm font-bold flex items-center gap-2 ${
              isLight ? "text-slate-900" : "text-dash-text-primary"
            }`}>
              <Youtube className="w-4 h-4 text-rose-500" />
              <span>Audience & Marketing Channels</span>
            </h3>

            <div className="space-y-3.5 text-xs">
              <div>
                <label className={`block font-semibold mb-1 ${isLight ? "text-slate-700" : "text-dash-text-secondary"}`}>
                  Primary Social / YouTube Channel
                </label>
                <input
                  type="text"
                  disabled={!isEditing}
                  value={socialChannel}
                  onChange={(e) => setSocialChannel(e.target.value)}
                  placeholder="https://youtube.com/@channel"
                  className={`w-full px-3 py-2 rounded-xl border disabled:opacity-75 focus:outline-none transition ${
                    isLight
                      ? "bg-slate-50 border-slate-200 text-slate-900 placeholder:text-slate-400 focus:border-sky-500"
                      : "bg-dash-surface border-dash-border text-dash-text-primary focus:border-dash-border-focus"
                  }`}
                />
              </div>

              <div>
                <label className={`block font-semibold mb-1 ${isLight ? "text-slate-700" : "text-dash-text-secondary"}`}>
                  Blog / Review Website URL
                </label>
                <input
                  type="url"
                  disabled={!isEditing}
                  value={website}
                  onChange={(e) => setWebsite(e.target.value)}
                  placeholder="https://techreviewsbd.com"
                  className={`w-full px-3 py-2 rounded-xl border disabled:opacity-75 focus:outline-none transition ${
                    isLight
                      ? "bg-slate-50 border-slate-200 text-slate-900 placeholder:text-slate-400 focus:border-sky-500"
                      : "bg-dash-surface border-dash-border text-dash-text-primary focus:border-dash-border-focus"
                  }`}
                />
              </div>

              <div>
                <label className={`block font-semibold mb-1 ${isLight ? "text-slate-700" : "text-dash-text-secondary"}`}>
                  Content Niche & Specialization
                </label>
                <input
                  type="text"
                  disabled={!isEditing}
                  value={niche}
                  onChange={(e) => setNiche(e.target.value)}
                  placeholder="Mechanical Keyboards, Audio Gear, Smartphones"
                  className={`w-full px-3 py-2 rounded-xl border disabled:opacity-75 focus:outline-none transition ${
                    isLight
                      ? "bg-slate-50 border-slate-200 text-slate-900 placeholder:text-slate-400 focus:border-sky-500"
                      : "bg-dash-surface border-dash-border text-dash-text-primary focus:border-dash-border-focus"
                  }`}
                />
              </div>

              <div className="pt-2">
                <label className={`block font-semibold mb-2 ${isLight ? "text-slate-700" : "text-dash-text-secondary"}`}>
                  Notification Preferences
                </label>
                <div className="space-y-2">
                  <label className={`flex items-center gap-2 cursor-pointer ${isLight ? "text-slate-600" : "text-dash-text-muted"}`}>
                    <input
                      type="checkbox"
                      disabled={!isEditing}
                      checked={notifications.orderAlerts !== false}
                      onChange={(e) =>
                        setNotifications((prev) => ({ ...prev, orderAlerts: e.target.checked }))
                      }
                      className="rounded border-slate-300"
                    />
                    <span>Instant email alert when a customer purchase is attributed</span>
                  </label>

                  <label className={`flex items-center gap-2 cursor-pointer ${isLight ? "text-slate-600" : "text-dash-text-muted"}`}>
                    <input
                      type="checkbox"
                      disabled={!isEditing}
                      checked={notifications.payoutAlerts !== false}
                      onChange={(e) =>
                        setNotifications((prev) => ({ ...prev, payoutAlerts: e.target.checked }))
                      }
                      className="rounded border-slate-300"
                    />
                    <span>Disbursement confirmation and transaction receipts</span>
                  </label>
                </div>
              </div>
            </div>
          </div>
        </div>
      </form>
    </div>
  );
}
