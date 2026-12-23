import BackMyListingsItem from "@/Components/SellYourDevice/BackMyListingsItem";
import ListingSection from "@/Components/SellYourDevice/ListingSection";
import PostAnotherAdButton from "@/Components/SellYourDevice/PostAnotherAdButton";
import SellYourDeviceSection from "@/Components/SellYourDevice/SellYourDeviceSection";
import type { useSellYourDevice } from "@/Components/SellYourDevice/hooks/useSellYourDevice";

interface SubmittedNoticeProps {
  sellYourDevice: ReturnType<typeof useSellYourDevice>;
}

/** Shown in place of the form once the listing was posted or updated. */
export default function SubmittedNotice({ sellYourDevice }: SubmittedNoticeProps) {
  const { isEditing, form, setSubmitted, setForm, setImages, setFeatures } = sellYourDevice;

  return (
    <div className="min-h-screen flex items-center justify-center bg-orange-50 px-4">
      <div className="bg-white rounded-2xl shadow-lg p-10 max-w-md w-full text-center">
        <SellYourDeviceSection />
        <h2 className="text-2xl font-bold text-gray-800 mb-2">
          {isEditing ? "Listing Updated!" : "Ad Posted Successfully!"}
        </h2>
        <ListingSection form={form} isEditing={isEditing} />
        {isEditing ? (
          <BackMyListingsItem />
        ) : (
          <PostAnotherAdButton
            setSubmitted={setSubmitted}
            setForm={setForm}
            setImages={setImages}
            setFeatures={setFeatures}
          />
        )}
      </div>
    </div>
  );
}
