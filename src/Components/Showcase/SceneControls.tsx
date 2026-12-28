import { ChevronDown, Volume2, VolumeX } from "lucide-react";

const ROUND = "flex h-[54px] cursor-pointer items-center justify-center rounded-full bg-white text-base font-medium text-ink outline-offset-2 hover:bg-[#eef5f4] focus-visible:outline-2 focus-visible:outline-ink max-lg:h-11 max-lg:text-sm";

interface SceneControlsProps {
  soundOn: boolean;
  toggleSound: () => void;
  className: string;
}

/** The way past a scene, and its sound. */
export default function SceneControls({ soundOn, toggleSound, className }: SceneControlsProps) {
  const Icon = soundOn ? Volume2 : VolumeX;
  return (
    <div className={className}>
      <a href="#products" className={`${ROUND} gap-3.5 px-7 max-lg:gap-2 max-lg:px-4`}>Skip to products<ChevronDown className="size-4.5" strokeWidth={1.8} aria-hidden /></a>
      <button type="button" onClick={toggleSound} aria-pressed={soundOn} aria-label="Sound" className={`${ROUND} w-[54px] max-lg:w-11`}><Icon className="size-5" strokeWidth={1.8} aria-hidden /></button>
    </div>
  );
}
