import type { useSellYourDevice } from "@/Components/SellYourDevice/hooks/useSellYourDevice";

type SellYourDeviceButtonProps = Pick<
  ReturnType<typeof useSellYourDevice>,
  | "handleSubmit" | "submitting" | "isEditing"
>;

export default function SellYourDeviceButton({ handleSubmit, submitting, isEditing }: SellYourDeviceButtonProps) {
  return (
    <button
      onClick={handleSubmit}
      disabled={submitting}
      className="w-full py-3.5 rounded-2xl text-white font-bold text-base shadow-md active:scale-95 transition-transform gradient disabled:opacity-60 disabled:active:scale-100"
    >
      {submitting
        ? isEditing
          ? "Updating..."
          : "Posting..."
        : isEditing
          ? "Update Ad"
          : "Post My Ad"}
    </button>
  );
}
