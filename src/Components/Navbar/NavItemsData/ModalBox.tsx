"use client";

import type { ModalBoxProps } from "@/types/props/layout";
import BrandsList from "@/Components/Navbar/NavItemsData/ModalBox/BrandsList";
import ModalBoxList from "@/Components/Navbar/NavItemsData/ModalBox/ModalBoxList";
import DiscoveryOptionsList from "@/Components/Navbar/NavItemsData/ModalBox/DiscoveryOptionsList";
import UsedDeviceOptionsList from "@/Components/Navbar/NavItemsData/ModalBox/UsedDeviceOptionsList";
import { companyProfile } from "@/Components/Navbar/NavItemsData/ModalBox/modalBox.data";
import { partners } from "@/Components/Navbar/NavItemsData/ModalBox/modalBox.data";
import { usedDeviceOptions } from "@/Components/Navbar/NavItemsData/ModalBox/modalBox.data";
import { discoveryOptions } from "@/Components/Navbar/NavItemsData/ModalBox/modalBox.data";

const ModalBox = ({ title, categories, brands, setIsHovered }: ModalBoxProps) => {
  return (
    <div>
      {(title === "company profile" || title === "categories") && (
        <ModalBoxList
          title={title}
          categories={categories}
          setIsHovered={setIsHovered}
          companyProfile={companyProfile}
        />
      )}

      {/* Brands */}
      <BrandsList
        title={title}
        brands={brands}
        setIsHovered={setIsHovered}
        partners={partners}
      />

      {/* Used Device Options */}
      {title === "usedDevice" && (
        <UsedDeviceOptionsList
          usedDeviceOptions={usedDeviceOptions}
          setIsHovered={setIsHovered}
        />
      )}

      {/* Discovery Options */}
      {title === "discovery" && (
        <DiscoveryOptionsList
          discoveryOptions={discoveryOptions}
          setIsHovered={setIsHovered}
        />
      )}
    </div>
  );
};

export default ModalBox;
