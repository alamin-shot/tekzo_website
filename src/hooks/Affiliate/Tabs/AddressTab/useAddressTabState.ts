import { useAffiliate } from "@/context/AffiliateContext";
import { useState } from "react";

export function useAddressTabState() {
  const { addresses, addAddress, editAddress, deleteAddress, setDefaultAddress, theme } = useAffiliate();

  const isLight = theme === "light";

  // Modal State
  const [modalOpen, setModalOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [title, setTitle] = useState("");
  const [fullName, setFullName] = useState("");
  const [phone, setPhone] = useState("");
  const [streetAddress, setStreetAddress] = useState("");
  const [area, setArea] = useState("");
  const [city, setCity] = useState("Dhaka");
  const [postalCode, setPostalCode] = useState("");
  const [addressType, setAddressType] = useState("Office");
  const [isDefaultShipping, setIsDefaultShipping] = useState(false);
  const [isDefaultBilling, setIsDefaultBilling] = useState(false);
  const [loading, setLoading] = useState(false);

  // Delete modal
  const [deleteId, setDeleteId] = useState<string | null>(null);
  const [deleteLoading, setDeleteLoading] = useState(false);

  return {
    setEditingId, setTitle, setFullName, setPhone, setStreetAddress, setArea, setCity,
    setPostalCode, setAddressType, setIsDefaultShipping, addresses, setIsDefaultBilling,
    setModalOpen, setLoading, title, addressType, fullName, phone, streetAddress, area,
    city, postalCode, isDefaultShipping, isDefaultBilling, editingId, editAddress,
    addAddress, setDeleteLoading, deleteAddress, setDeleteId, isLight, setDefaultAddress,
    modalOpen, loading, deleteId, deleteLoading,
  };
}
