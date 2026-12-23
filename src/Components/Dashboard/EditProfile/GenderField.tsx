import { rec } from "@/lib/json";
import { PiGenderIntersexLight } from "react-icons/pi";
import { nodeOf } from "@/lib/render";
import { motion } from "framer-motion";
import { FieldError } from "@/Components/Dashboard/EditProfile/FieldError";
import GenderOptions from "@/Components/Dashboard/EditProfile/GenderOptions";
import type { useEditProfile } from "@/Components/Dashboard/EditProfile/hooks/useEditProfile";

interface GenderFieldProps {
  editProfile: ReturnType<typeof useEditProfile>;
}

export default function GenderField({ editProfile }: GenderFieldProps) {
  const { genderRef, handleTabToggle, fieldErrors, formData, activeTab } = editProfile;

  return (
    <div className="flex flex-col gap-2 relative" ref={genderRef}>
      <label className="text-[11px] font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500 ml-1">
        Gender
      </label>
      <button
        type="button"
        onClick={() => handleTabToggle("gender")}
        className={`flex items-center justify-between px-4 py-3 bg-slate-50/70 dark:bg-white/[0.02] rounded-2xl border transition-all group cursor-pointer ${
                  rec(fieldErrors)?.gender
                    ? "border-rose-400 bg-rose-50/20"
                    : "border-slate-200/80 dark:border-white/[0.06] hover:border-slate-300 dark:hover:border-white/20"
                }`}
      >
        <div className="flex items-center gap-3.5">
          <PiGenderIntersexLight
            size={20}
            className="text-slate-400 dark:text-slate-500 group-hover:text-slate-900 dark:group-hover:text-white transition-colors"
          />
          <span className="text-sm font-semibold text-slate-900 dark:text-white capitalize">
            {nodeOf(formData.gender)}
          </span>
        </div>
        <motion.div
          animate={{ rotate: activeTab === "gender" ? 180 : 0 }}
          className="text-slate-400"
        >
          <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
            <path
              d="M2.5 4.5L6 8L9.5 4.5"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </motion.div>
      </button>
      <FieldError errors={fieldErrors} field="gender" />

      <GenderOptions editProfile={editProfile} />
    </div>
  );
}
