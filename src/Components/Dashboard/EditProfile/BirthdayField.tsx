import { rec } from "@/lib/json";
import { FiCalendar } from "react-icons/fi";
import { inputValue } from "@/lib/render";
import { FieldError } from "@/Components/Dashboard/EditProfile/FieldError";
import type { useEditProfile } from "@/Components/Dashboard/EditProfile/hooks/useEditProfile";

type BirthdayFieldProps = Pick<
  ReturnType<typeof useEditProfile>,
  | "fieldErrors" | "formData" | "setFormData" | "setFieldErrors"
>;

export default function BirthdayField({ fieldErrors, formData, setFormData, setFieldErrors }: BirthdayFieldProps) {
  return (
    <div className="flex flex-col gap-2">
      <label className="text-[11px] font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500 ml-1">
        Birthday
      </label>
      <div
        className={`flex items-center gap-3.5 px-4 py-3 bg-slate-50/70 dark:bg-white/[0.02] rounded-2xl border transition-all ${
                  rec(fieldErrors)?.date_of_birth
                    ? "border-rose-400 bg-rose-50/20"
                    : "border-slate-200/80 dark:border-white/[0.06] focus-within:border-[#02a98e] focus-within:ring-2 focus-within:ring-[#02a98e]/20"
                }`}
      >
        <FiCalendar size={18} className="text-slate-400 dark:text-slate-500" />
        <input
          type="date"
          value={inputValue(formData.birthday)}
          onChange={(e) => {
            setFormData({ ...formData, birthday: e.target.value });
            setFieldErrors({ ...Object.assign({}, fieldErrors), date_of_birth: null });
          }}
          className="bg-transparent w-full text-sm font-semibold text-slate-900 dark:text-white outline-none"
        />
      </div>
      <FieldError errors={fieldErrors} field="date_of_birth" />
    </div>
  );
}
