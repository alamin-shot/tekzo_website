"use client";
import type { FormEvent } from "react";

import React, { useState } from "react";
import Link from "next/link";
import { useAffiliate } from "@/context/AffiliateContext";
import { ShieldCheck, ArrowRight, ArrowLeft, Eye, EyeOff, Loader2, Sparkles, Zap, Lock, Percent, Clock, Wallet, AlertCircle, CheckCircle2, Sun, Moon } from "lucide-react";

export default function AffiliateAuth() {
  const { login, register, navigateTo, theme, toggleTheme } = useAffiliate();
  const isLight = theme === "light";
  const [authMode, setAuthMode] = useState("login"); // 'login' | 'register'
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  // Login form state
  const [loginEmail, setLoginEmail] = useState("Kawsar.affiliate@tekzo.com.bd");
  const [loginPassword, setLoginPassword] = useState("TekzoPartner2026!");
  const [rememberMe, setRememberMe] = useState(true);

  // Register form state
  const [regName, setRegName] = useState("");
  const [regEmail, setRegEmail] = useState("");
  const [regPhone, setRegPhone] = useState("");
  const [regChannel, setRegChannel] = useState("YouTube Creator");
  const [regChannelUrl, setRegChannelUrl] = useState("");
  const [regCode, setRegCode] = useState("");
  const [agreeTerms, setAgreeTerms] = useState(true);

  const handleLoginSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      await login(loginEmail, loginPassword);
      navigateTo("/affiliate-program");
    } catch {
      setError("Invalid credentials. Please verify your email and password.");
    } finally {
      setLoading(false);
    }
  };

  const handleRegisterSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!agreeTerms) {
      setError("Please accept the affiliate terms to proceed.");
      return;
    }
    setError("");
    setLoading(true);
    try {
      await register({
        name: regName || "New Affiliate Partner",
        email: regEmail,
        phone: regPhone,
        channel: `${regChannel}: ${regChannelUrl || "Active"}`,
        code: regCode,
      });
      navigateTo("/affiliate-program");
    } catch {
      setError("Application failed. Please verify your details.");
    } finally {
      setLoading(false);
    }
  };

  const handleDemoLogin = async () => {
    setError("");
    setLoading(true);
    try {
      await login("Kawsar.affiliate@tekzo.com.bd", "demo");
      navigateTo("/affiliate-program");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className={`w-full min-h-screen flex flex-col font-sans transition-colors duration-200 ${isLight ? "bg-slate-50 text-slate-900" : "bg-dash-bg text-dash-text-primary"}`}>
      {/* Top Standalone Header - Pure Solid Color */}
      <header className={`w-full border-b px-6 py-4 flex items-center justify-between transition-colors ${isLight ? "bg-white border-slate-200" : "bg-dash-surface border-dash-border"}`}>
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-sky-500 via-blue-600 to-indigo-600 flex items-center justify-center text-white shadow-xs">
            <Sparkles className="w-5 h-5 text-white" />
          </div>
          <div>
            <span className={`font-extrabold text-sm block leading-tight ${isLight ? "text-slate-900" : "text-dash-text-primary"}`}>Tekzo Partner Hub</span>
            <span className="text-[10px] text-sky-500 font-semibold uppercase tracking-wider">Affiliate Ecosystem</span>
          </div>
        </div>

        <div className="flex items-center gap-2">
          {/* Theme Switcher Button */}
          <button
            type="button"
            onClick={toggleTheme}
            className={`p-2 rounded-xl border transition-colors cursor-pointer ${
              isLight ? "bg-slate-100 border-slate-200 text-slate-600 hover:text-slate-900 hover:bg-slate-200" : "bg-dash-surface border-dash-border text-dash-text-muted hover:text-dash-text-primary"
            }`}
            aria-label={`Switch to ${theme === "light" ? "dark" : "light"} mode`}
            title={`Switch to ${theme === "light" ? "dark" : "light"} mode`}
          >
            {theme === "light" ? <Moon className="w-4 h-4 text-sky-600" /> : <Sun className="w-4 h-4 text-amber-400" />}
          </button>

          <Link
            href="/"
            className={`inline-flex items-center gap-1.5 text-xs font-semibold px-3 py-1.5 rounded-xl border transition ${
              isLight ? "text-slate-600 hover:text-slate-900 bg-slate-100 hover:bg-slate-200 border-slate-200" : "text-dash-text-muted hover:text-dash-text-primary bg-dash-surface border-dash-border"
            }`}
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Storefront</span>
          </Link>
        </div>
      </header>

      {/* Main Split Grid */}
      <div className="flex-1 flex flex-col lg:flex-row max-w-7xl w-full mx-auto p-4 sm:p-6 lg:p-10 gap-8 items-center justify-center">
        {/* Left Side: Value Proposition */}
        <div className="flex-1 max-w-xl space-y-6">
          <div
            className={`inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider border ${
              isLight ? "bg-sky-50 text-sky-700 border-sky-200" : "bg-sky-500/10 border-sky-500/20 text-sky-400"
            }`}
          >
            <Sparkles className="w-3.5 h-3.5" />
            Official Creator & Partner Portal
          </div>

          <h1 className={`text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight leading-tight ${isLight ? "text-slate-900" : "text-dash-text-primary"}`}>
            Monetize your audience with up to <span className="bg-gradient-to-r from-sky-500 to-blue-600 bg-clip-text text-transparent">12% commission</span>.
          </h1>

          <p className={`text-sm sm:text-base leading-relaxed ${isLight ? "text-slate-600" : "text-dash-text-muted"}`}>
            Recommend authentic electronics, accessories, and gear to your network with real-time attribution, 30-day tracking cookies, and guaranteed bi-weekly disbursements.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2">
            <div className={`p-4 rounded-2xl border shadow-xs ${isLight ? "bg-white border-slate-200" : "bg-dash-card border-dash-border"}`}>
              <div className={`w-8 h-8 rounded-xl flex items-center justify-center mb-2 ${isLight ? "bg-sky-50 text-sky-600" : "bg-sky-500/15 text-sky-400"}`}>
                <Percent className="w-4 h-4" />
              </div>
              <span className={`text-xs font-bold block ${isLight ? "text-slate-900" : "text-dash-text-primary"}`}>High Rates</span>
              <span className={`text-[11px] ${isLight ? "text-slate-500" : "text-dash-text-muted"}`}>Up to 12% per sale</span>
            </div>

            <div className={`p-4 rounded-2xl border shadow-xs ${isLight ? "bg-white border-slate-200" : "bg-dash-card border-dash-border"}`}>
              <div className={`w-8 h-8 rounded-xl flex items-center justify-center mb-2 ${isLight ? "bg-emerald-50 text-emerald-600" : "bg-emerald-500/15 text-emerald-400"}`}>
                <Wallet className="w-4 h-4" />
              </div>
              <span className={`text-xs font-bold block ${isLight ? "text-slate-900" : "text-dash-text-primary"}`}>Instant Payouts</span>
              <span className={`text-[11px] ${isLight ? "text-slate-500" : "text-dash-text-muted"}`}>bKash, Nagad & Bank</span>
            </div>

            <div className={`p-4 rounded-2xl border shadow-xs ${isLight ? "bg-white border-slate-200" : "bg-dash-card border-dash-border"}`}>
              <div className={`w-8 h-8 rounded-xl flex items-center justify-center mb-2 ${isLight ? "bg-purple-50 text-purple-600" : "bg-purple-500/15 text-purple-400"}`}>
                <Clock className="w-4 h-4" />
              </div>
              <span className={`text-xs font-bold block ${isLight ? "text-slate-900" : "text-dash-text-primary"}`}>30-Day Cookie</span>
              <span className={`text-[11px] ${isLight ? "text-slate-500" : "text-dash-text-muted"}`}>Full attribution</span>
            </div>
          </div>
        </div>

        {/* Right Side: Auth Card */}
        <div className={`w-full max-w-md rounded-3xl border p-6 sm:p-8 shadow-2xl space-y-6 ${isLight ? "bg-white border-slate-200 shadow-slate-200/50" : "bg-dash-card border-dash-border"}`}>
          {/* Segmented iOS Toggle */}
          <div className={`ios-segmented-control w-full flex justify-between p-1 border rounded-2xl ${isLight ? "bg-slate-100 border-slate-200" : "bg-dash-surface border-dash-border"}`}>
            <button
              type="button"
              onClick={() => {
                setAuthMode("login");
                setError("");
              }}
              className={`flex-1 py-2.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                authMode === "login"
                  ? isLight
                    ? "bg-white text-slate-900 shadow-sm"
                    : "bg-dash-card text-dash-text-primary shadow-sm"
                  : isLight
                    ? "text-slate-500 hover:text-slate-900"
                    : "text-dash-text-muted hover:text-dash-text-primary"
              }`}
            >
              Sign In
            </button>
            <button
              type="button"
              onClick={() => {
                setAuthMode("register");
                setError("");
              }}
              className={`flex-1 py-2.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                authMode === "register"
                  ? isLight
                    ? "bg-white text-slate-900 shadow-sm"
                    : "bg-dash-card text-dash-text-primary shadow-sm"
                  : isLight
                    ? "text-slate-500 hover:text-slate-900"
                    : "text-dash-text-muted hover:text-dash-text-primary"
              }`}
            >
              Register Partner
            </button>
          </div>

          {error && (
            <div className={`p-3.5 rounded-xl border text-xs flex items-center gap-2 ${isLight ? "bg-rose-50 border-rose-200 text-rose-700" : "bg-rose-500/15 border-rose-500/30 text-rose-400"}`}>
              <AlertCircle className="w-4 h-4 flex-shrink-0" />
              <span>{error}</span>
            </div>
          )}

          {authMode === "login" ? (
            <form onSubmit={handleLoginSubmit} className="space-y-4">
              <div>
                <label className={`block text-xs font-semibold mb-1.5 ${isLight ? "text-slate-700" : "text-dash-text-secondary"}`}>Partner Email</label>
                <input
                  type="email"
                  required
                  value={loginEmail}
                  onChange={(e) => setLoginEmail(e.target.value)}
                  placeholder="your.name@tekzo.com.bd"
                  className={`w-full px-4 py-2.5 rounded-xl text-xs focus:outline-none transition border ${
                    isLight
                      ? "bg-slate-50 border-slate-200 text-slate-900 placeholder:text-slate-400 focus:bg-white focus:border-sky-500 focus:ring-2 focus:ring-sky-500/20"
                      : "bg-dash-surface border-dash-border text-dash-text-primary focus:border-dash-border-focus"
                  }`}
                />
              </div>

              <div>
                <div className="flex items-center justify-between mb-1.5">
                  <label className={`text-xs font-semibold ${isLight ? "text-slate-700" : "text-dash-text-secondary"}`}>Password</label>
                  <button type="button" onClick={() => setShowPassword((p) => !p)} className={`text-[11px] hover:underline cursor-pointer ${isLight ? "text-sky-600 font-semibold" : "text-sky-400"}`}>
                    {showPassword ? "Hide" : "Show"}
                  </button>
                </div>
                <input
                  type={showPassword ? "text" : "password"}
                  required
                  value={loginPassword}
                  onChange={(e) => setLoginPassword(e.target.value)}
                  placeholder="••••••••••••"
                  className={`w-full px-4 py-2.5 rounded-xl text-xs focus:outline-none transition border ${
                    isLight
                      ? "bg-slate-50 border-slate-200 text-slate-900 placeholder:text-slate-400 focus:bg-white focus:border-sky-500 focus:ring-2 focus:ring-sky-500/20"
                      : "bg-dash-surface border-dash-border text-dash-text-primary focus:border-dash-border-focus"
                  }`}
                />
              </div>

              <div className="flex items-center justify-between text-xs pt-1">
                <label className={`flex items-center gap-2 cursor-pointer ${isLight ? "text-slate-600" : "text-dash-text-muted"}`}>
                  <input
                    type="checkbox"
                    checked={rememberMe}
                    onChange={(e) => setRememberMe(e.target.checked)}
                    className={`rounded ${isLight ? "border-slate-300 text-sky-600 focus:ring-sky-500" : "border-dash-border"}`}
                  />
                  <span>Remember me</span>
                </label>
                <span className={`text-[11px] ${isLight ? "text-slate-500" : "text-dash-text-muted"}`}>Reset via Support</span>
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full py-3 rounded-xl bg-gradient-to-r from-blue-600 to-sky-500 hover:from-blue-500 hover:to-sky-400 text-white font-bold text-xs shadow-lg transition flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50"
              >
                {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : "Access Partner Dashboard"}
              </button>

              <button
                type="button"
                onClick={handleDemoLogin}
                className={`w-full py-2.5 rounded-xl border text-xs font-semibold transition cursor-pointer flex items-center justify-center gap-2 ${
                  isLight
                    ? "bg-slate-50 border-slate-200 hover:bg-slate-100 text-slate-700 hover:text-slate-900"
                    : "bg-dash-surface border-dash-border hover:border-dash-border-focus text-dash-text-secondary hover:text-dash-text-primary"
                }`}
              >
                <Zap className="w-3.5 h-3.5 text-amber-500" />
                <span>One-Click Demo Partner Sign In</span>
              </button>
            </form>
          ) : (
            <form onSubmit={handleRegisterSubmit} className="space-y-3.5">
              <div>
                <label className={`block text-xs font-semibold mb-1 ${isLight ? "text-slate-700" : "text-dash-text-secondary"}`}>Full Name / Channel Name</label>
                <input
                  type="text"
                  required
                  value={regName}
                  onChange={(e) => setRegName(e.target.value)}
                  placeholder="Tech Explorer BD"
                  className={`w-full px-4 py-2 rounded-xl text-xs focus:outline-none transition border ${
                    isLight
                      ? "bg-slate-50 border-slate-200 text-slate-900 placeholder:text-slate-400 focus:bg-white focus:border-sky-500 focus:ring-2 focus:ring-sky-500/20"
                      : "bg-dash-surface border-dash-border text-dash-text-primary focus:border-dash-border-focus"
                  }`}
                />
              </div>

              <div className="grid grid-cols-2 gap-2.5">
                <div>
                  <label className={`block text-xs font-semibold mb-1 ${isLight ? "text-slate-700" : "text-dash-text-secondary"}`}>Email</label>
                  <input
                    type="email"
                    required
                    value={regEmail}
                    onChange={(e) => setRegEmail(e.target.value)}
                    placeholder="partner@gmail.com"
                    className={`w-full px-3 py-2 rounded-xl text-xs focus:outline-none transition border ${
                      isLight
                        ? "bg-slate-50 border-slate-200 text-slate-900 placeholder:text-slate-400 focus:bg-white focus:border-sky-500 focus:ring-2 focus:ring-sky-500/20"
                        : "bg-dash-surface border-dash-border text-dash-text-primary focus:border-dash-border-focus"
                    }`}
                  />
                </div>
                <div>
                  <label className={`block text-xs font-semibold mb-1 ${isLight ? "text-slate-700" : "text-dash-text-secondary"}`}>Mobile No</label>
                  <input
                    type="tel"
                    required
                    value={regPhone}
                    onChange={(e) => setRegPhone(e.target.value)}
                    placeholder="+8801700..."
                    className={`w-full px-3 py-2 rounded-xl text-xs focus:outline-none transition border ${
                      isLight
                        ? "bg-slate-50 border-slate-200 text-slate-900 placeholder:text-slate-400 focus:bg-white focus:border-sky-500 focus:ring-2 focus:ring-sky-500/20"
                        : "bg-dash-surface border-dash-border text-dash-text-primary focus:border-dash-border-focus"
                    }`}
                  />
                </div>
              </div>

              <div>
                <label className={`block text-xs font-semibold mb-1 ${isLight ? "text-slate-700" : "text-dash-text-secondary"}`}>Primary Promotional Channel</label>
                <select
                  value={regChannel}
                  onChange={(e) => setRegChannel(e.target.value)}
                  className={`w-full px-3 py-2 rounded-xl text-xs focus:outline-none transition border ${
                    isLight
                      ? "bg-slate-50 border-slate-200 text-slate-900 focus:bg-white focus:border-sky-500 focus:ring-2 focus:ring-sky-500/20"
                      : "bg-dash-surface border-dash-border text-dash-text-primary focus:border-dash-border-focus"
                  }`}
                >
                  <option value="YouTube Creator">YouTube Tech Creator</option>
                  <option value="Facebook Group">Facebook Tech Community</option>
                  <option value="Instagram / TikTok">Instagram / Short Video</option>
                  <option value="Blog / Website">Tech Blog / Deals Portal</option>
                  <option value="Discord / Telegram">Discord / Telegram Group</option>
                </select>
              </div>

              <div>
                <label className={`block text-xs font-semibold mb-1 ${isLight ? "text-slate-700" : "text-dash-text-secondary"}`}>Channel URL / Profile Link</label>
                <input
                  type="url"
                  value={regChannelUrl}
                  onChange={(e) => setRegChannelUrl(e.target.value)}
                  placeholder="https://youtube.com/@channel"
                  className={`w-full px-4 py-2 rounded-xl text-xs focus:outline-none transition border ${
                    isLight
                      ? "bg-slate-50 border-slate-200 text-slate-900 placeholder:text-slate-400 focus:bg-white focus:border-sky-500 focus:ring-2 focus:ring-sky-500/20"
                      : "bg-dash-surface border-dash-border text-dash-text-primary focus:border-dash-border-focus"
                  }`}
                />
              </div>

              <div>
                <label className={`block text-xs font-semibold mb-1 ${isLight ? "text-slate-700" : "text-dash-text-secondary"}`}>Preferred Referral Code (Optional)</label>
                <input
                  type="text"
                  value={regCode}
                  onChange={(e) => setRegCode(e.target.value.toUpperCase())}
                  placeholder="e.g. TECHDEAL"
                  className={`w-full px-4 py-2 rounded-xl text-xs focus:outline-none transition uppercase font-mono border ${
                    isLight
                      ? "bg-slate-50 border-slate-200 text-slate-900 placeholder:text-slate-400 focus:bg-white focus:border-sky-500 focus:ring-2 focus:ring-sky-500/20"
                      : "bg-dash-surface border-dash-border text-dash-text-primary focus:border-dash-border-focus"
                  }`}
                />
              </div>

              <div className="pt-1">
                <label className={`flex items-start gap-2 cursor-pointer text-[11px] ${isLight ? "text-slate-600" : "text-dash-text-muted"}`}>
                  <input
                    type="checkbox"
                    checked={agreeTerms}
                    onChange={(e) => setAgreeTerms(e.target.checked)}
                    className={`mt-0.5 rounded ${isLight ? "border-slate-300 text-sky-600 focus:ring-sky-500" : "border-dash-border"}`}
                  />
                  <span>I agree to the Tekzo Affiliate Operating Agreement and Code of Conduct.</span>
                </label>
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full py-3 rounded-xl bg-gradient-to-r from-blue-600 to-sky-500 hover:from-blue-500 hover:to-sky-400 text-white font-bold text-xs shadow-lg transition flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50"
              >
                {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : "Submit Application"}
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
