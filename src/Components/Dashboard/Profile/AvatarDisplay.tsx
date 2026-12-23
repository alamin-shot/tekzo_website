import type { AvatarDisplayProps } from "@/types/props/dashboard";
import Image from "next/image";
import { mediaSrc } from "@/helpers/media";
import { FiUser } from "react-icons/fi";

export function AvatarDisplay({
  sizeClass,
  iconSize,
  profilePicture,
  imgError,
  onError,
}: AvatarDisplayProps) {
  return (
    <div
      className={`${sizeClass} rounded-full overflow-hidden border-4 border-white dark:border-slate-800 shadow-lg bg-slate-100 dark:bg-white/5 flex items-center justify-center transition-all`}
    >
      {profilePicture && !imgError ? (
        <Image
          src={mediaSrc(profilePicture)}
          alt="User Avatar"
          width={200}
          height={200}
          className="w-full h-full object-cover"
          onError={onError}
          priority
          fetchPriority="high"
        />
      ) : (
        <div className="bg-slate-100 dark:bg-white/[0.06] w-full h-full flex items-center justify-center text-slate-400 dark:text-slate-500">
          <FiUser size={iconSize} />
        </div>
      )}
    </div>
  );
}
