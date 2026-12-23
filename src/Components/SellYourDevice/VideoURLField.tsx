import { SectionCard } from "@/Components/SellYourDevice/SectionCard";
import { Label } from "@/Components/SellYourDevice/Label";
import { inputValue } from "@/lib/render";
import type { useSellYourDevice } from "@/Components/SellYourDevice/hooks/useSellYourDevice";

type VideoURLFieldProps = Pick<
  ReturnType<typeof useSellYourDevice>,
  | "form" | "handleChange"
>;

export default function VideoURLField({ form, handleChange }: VideoURLFieldProps) {
  return (
    <SectionCard title="Video (Optional)" icon="🎥">
      <Label>YouTube / TikTok / Drive Link</Label>
      <div className="relative">
        <input
          type="url"
          placeholder="https://youtube.com/watch?v=..."
          className="w-full pl-9 pr-3.5 py-2.5 rounded-xl border border-gray-200 text-sm text-gray-700 bg-white outline-none focus:ring-2 focus:ring-orange-100 transition"
          value={inputValue(form.video_url)}
          onChange={(e) => handleChange("video_url", e.target.value)}
        />
        <span className="absolute left-3 top-2.5 text-gray-400 text-sm">
          🔗
        </span>
      </div>
      <p className="text-xs text-gray-400 mt-1.5">
        Share a video showcasing your device&apos;s condition
      </p>
    </SectionCard>
  );
}
