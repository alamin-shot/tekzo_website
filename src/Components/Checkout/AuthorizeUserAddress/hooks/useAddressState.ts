import { useState } from "react";
import type { AddressType } from "@/types/address";

export function useAddressState() {
  const [rawAddresses, setRawAddresses] = useState<unknown>([]); // full API array
  const [loading, setLoading] = useState(true);
  const [selectedTab, setSelectedTab] = useState<AddressType | "">(""); // active label tab
  const [selectedId, setSelectedId] = useState<unknown>(null); // selected address id
  const [isAddPopupOpen, setIsAddPopupOpen] = useState(false);

  return {
    setRawAddresses, setSelectedTab, selectedId, setSelectedId, setLoading,
    setIsAddPopupOpen, rawAddresses, selectedTab, loading, isAddPopupOpen,
  };
}
