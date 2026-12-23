import { Image as ImageIcon } from "lucide-react";
import type { useApplicationForm } from "@/Components/ReuseableComponent/JobApplicationForm/hooks/useApplicationForm";

type PhotoFieldsProps = Pick<
  ReturnType<typeof useApplicationForm>,
  | "handleChange" | "formData"
>;

export default function PhotoFields({ handleChange, formData }: PhotoFieldsProps) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
      <div className="space-y-2">
        <label className="block font-bold text-slate-700 text-sm">
          Photo (Max 2mb)
        </label>
        <div className="relative group">
          <input
            type="file"
            name="photo"
            accept="image/jpg,image/jpeg,image/png"
            onChange={handleChange}
            className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-10"
          />
          <div className="flex items-center px-4 py-3 rounded-full border border-slate-200 text-slate-400 text-sm group-hover:border-orange-300 transition-all">
            <ImageIcon
              size={18}
              className="text-orange-400 mr-2 shrink-0"
            />
            <span className="truncate">
              {formData.photo ? formData.photo.name : "Choose Image"}
            </span>
          </div>
        </div>
      </div>

      <div className="space-y-2">
        <label className="block font-bold text-slate-700 text-sm">
          Gender *
        </label>
        <select
          name="gender"
          required
          value={formData.gender}
          onChange={handleChange}
          className="w-full px-6 py-3 rounded-full border border-slate-200 outline-none text-slate-500 text-sm appearance-none bg-no-repeat bg-[right_1.5rem_center] bg-[url('https://cdn-icons-png.flaticon.com/512/271/271210.png')] bg-[length:12px]"
        >
          <option value="">Choose Gender</option>
          <option value="Male">Male</option>
          <option value="Female">Female</option>
        </select>
      </div>

      <div className="space-y-2">
        <label className="block font-bold text-slate-700 text-sm">
          Age *
        </label>
        <input
          type="number"
          name="age"
          required
          value={formData.age}
          onChange={handleChange}
          placeholder="Enter Your Age"
          className="w-full px-6 py-3 rounded-full border border-slate-200 outline-none text-sm transition-all focus:border-orange-400"
        />
      </div>
    </div>
  );
}
