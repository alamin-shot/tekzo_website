import { useAffiliate } from "@/context/AffiliateContext";
import { useState, type FormEvent, type MouseEvent } from "react";

export function useProfileTab() {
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

  return {
    isLight, profile, isEditing, handleStartEdit, handleCancelEdit, handleSaveSubmit,
    loading, name, setName, email, setEmail, phone, setPhone, companyName, setCompanyName,
    taxId, setTaxId, socialChannel, setSocialChannel, website, setWebsite, niche, setNiche,
    notifications, setNotifications,
  };
}
