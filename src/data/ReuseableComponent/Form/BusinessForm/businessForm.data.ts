import type { BusinessFormData, StringMap } from "@/types/props/content";

export const initialFormData: BusinessFormData = {
  businessOwner: "",
  businessName: "",
  primaryPhone: "",
  secondaryPhone: "",
  email: "",
  district: "",
  upazila: "",
  thana: "",
  postcode: "",
  streetAddress: "",
  tradeLicenseNumber: "",
  platformUrl: "",
  businessTradeLicense: null,
  businessLogo: null,
  businessOwnerNid: null,
  businessOwnerPhoto: null,
  agreedToPolicy: false,
};

export const initialFileNames: StringMap = {
  businessTradeLicense: "",
  businessLogo: "",
  businessOwnerNid: "",
  businessOwnerPhoto: "",
};

export const FIELD_LABELS: StringMap = {
  businessOwner: "Business Owner",
  businessName: "Business Name",
  primaryPhone: "Primary Phone",
  secondaryPhone: "Secondary Phone",
  email: "Email",
  district: "District",
  upazila: "Upazila / Area",
  thana: "Thana",
  postcode: "Postcode",
  streetAddress: "Street Address",
  tradeLicenseNumber: "Trade License Number",
  platformUrl: "Platform URL",
  businessTradeLicense: "Business Trade License",
  businessLogo: "Business Logo",
  businessOwnerNid: "Business Owner NID",
  businessOwnerPhoto: "Business Owner Photo",
};
