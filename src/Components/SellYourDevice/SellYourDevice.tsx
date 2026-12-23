"use client";

import type { SellYourDeviceProps } from "@/types/props/product";
import { FieldError } from "@/Components/SellYourDevice/FieldError";
import { useSellYourDevice } from "@/Components/SellYourDevice/hooks/useSellYourDevice";
import SellYourDeviceButton from "@/Components/SellYourDevice/SellYourDeviceButton";
import VideoURLField from "@/Components/SellYourDevice/VideoURLField";
import DescriptionField from "@/Components/SellYourDevice/DescriptionField";
import ContactField from "@/Components/SellYourDevice/ContactField";
import KeyFeaturesFields from "@/Components/SellYourDevice/KeyFeaturesFields";
import PricingField from "@/Components/SellYourDevice/PricingField";
import BasicInfo from "@/Components/SellYourDevice/BasicInfo";
import DeviceDetails from "@/Components/SellYourDevice/DeviceDetails";
import { ListingLoadErrorNotice, ListingLoadingNotice } from "@/Components/SellYourDevice/ListingNotices";
import SubmittedNotice from "@/Components/SellYourDevice/SubmittedNotice";
import ImagesSection from "@/Components/SellYourDevice/ImagesSection";

 // ─── Main component ───────────────────────────────────────────────────────────
export default function SellYourDevice({
  categories = [],
  brands = [],
  districts = [],
  requestId,
}: SellYourDeviceProps) {
  const sellYourDevice = useSellYourDevice({ requestId, categories });
  const {
    submitted, isEditing, form, loadingExisting, loadError, handleSubmit, errors, handleChange, flatCategories,
    features, updateFeature, removeFeature, addFeature, submitError, submitting,
  } = sellYourDevice;

  // ─── Success screen ───────────────────────────────────────────────────────
  if (submitted) {
    return <SubmittedNotice sellYourDevice={sellYourDevice} />;
  }

  if (loadingExisting) return <ListingLoadingNotice />;

  if (loadError) return <ListingLoadErrorNotice loadError={loadError} />;

  return (
    <div className="scroll-smooth">
      <form
        onSubmit={handleSubmit}
        noValidate
        className="max-w-2xl mx-auto py-6 space-y-4"
      >
        {/* ── Basic Info ── */}
        <BasicInfo
          errors={errors}
          form={form}
          handleChange={handleChange}
          flatCategories={flatCategories}
          districts={districts}
        />

        {/* ── Device Details ── */}
        <DeviceDetails
          errors={errors}
          form={form}
          handleChange={handleChange}
          brands={brands}
        />

        {/* ── Key Features ── */}
        <KeyFeaturesFields
          features={features}
          updateFeature={updateFeature}
          removeFeature={removeFeature}
          addFeature={addFeature}
        />

        {/* ── Images ── */}
        <ImagesSection sellYourDevice={sellYourDevice} />

        {/* ── Video URL ── */}
        <VideoURLField form={form} handleChange={handleChange} />

        {/* ── Pricing ── */}
        <PricingField errors={errors} form={form} handleChange={handleChange} />

        {/* ── Description ── */}
        <DescriptionField errors={errors} form={form} handleChange={handleChange} />

        {/* ── Contact ── */}
        <ContactField errors={errors} form={form} handleChange={handleChange} />

        <FieldError msg={submitError} />

        <SellYourDeviceButton
          handleSubmit={handleSubmit}
          submitting={submitting}
          isEditing={isEditing}
        />
      </form>
    </div>
  );
}
