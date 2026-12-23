/** Contact/ContactForm controlled fields. */
export type ContactFields = {
  name: string;
  phone: string;
  email: string;
  subject: string;
  message: string;
};

/** Claim/ClaimWarranty result view. */
export type ClaimStatus = "success" | "unsuccess" | null;

/** Claim/HowToClaimClient language toggle. */
export type ClaimLanguage = "en" | "bn";

/** ReuseableComponent/JobApplicationForm (only referenced from the hidden careers page). */
export type JobApplicationFormProps = {
  slug?: unknown;
};

/** JobApplicationForm fields; a cancelled file picker leaves `undefined`. */
export type JobApplicationData = {
  name: string;
  email: string;
  phone: string;
  gender: string;
  age: string;
  skills: string;
  reason_of_join: string;
  choos_reason: string;
  photo: File | null | undefined;
  cv: File | null | undefined;
};

/** ReuseableComponent/Form/BusinessForm (partner registration). */
export type BusinessFormData = {
  businessOwner: string;
  businessName: string;
  primaryPhone: string;
  secondaryPhone: string;
  email: string;
  district: string;
  upazila: string;
  thana: string;
  postcode: string;
  streetAddress: string;
  tradeLicenseNumber: string;
  platformUrl: string;
  businessTradeLicense: File | null;
  businessLogo: File | null;
  businessOwnerNid: File | null;
  businessOwnerPhoto: File | null;
  agreedToPolicy: boolean;
};
