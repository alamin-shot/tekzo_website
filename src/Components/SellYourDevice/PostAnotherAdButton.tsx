import {
  emptyForm,
  PRIMARY,
  SECONDARY,
} from "@/data/SellYourDevice/sellYourDevice.data";
import type { useSellYourDevice } from "@/hooks/SellYourDevice/useSellYourDevice";

type PostAnotherAdButtonProps = Pick<
  ReturnType<typeof useSellYourDevice>,
  | "setSubmitted" | "setForm" | "setImages" | "setFeatures"
>;

export default function PostAnotherAdButton({ setSubmitted, setForm, setImages, setFeatures }: PostAnotherAdButtonProps) {
  return (
    <button
      onClick={() => {
        setSubmitted(false);
        setForm(emptyForm);
        setImages([]);
        setFeatures([{ key: "", value: "" }]);
      }}
      className="w-full py-3 rounded-xl text-white font-semibold text-sm transition"
      style={{
        background: `linear-gradient(135deg, ${PRIMARY}, ${SECONDARY})`,
      }}
    >
      Post Another Ad
    </button>
  );
}
