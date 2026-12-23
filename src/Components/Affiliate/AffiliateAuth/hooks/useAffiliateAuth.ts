import { useAffiliate } from "@/context/AffiliateContext";
import { useState, type FormEvent } from "react";

export function useAffiliateAuth() {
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

  return {
    isLight, toggleTheme, theme, setAuthMode, setError, authMode, error, handleLoginSubmit,
    loginEmail, setLoginEmail, setShowPassword, showPassword, loginPassword,
    setLoginPassword, rememberMe, setRememberMe, loading, handleDemoLogin,
    handleRegisterSubmit, regName, setRegName, regEmail, setRegEmail, regPhone,
    setRegPhone, regChannel, setRegChannel, regChannelUrl, setRegChannelUrl, regCode,
    setRegCode, agreeTerms, setAgreeTerms,
  };
}
