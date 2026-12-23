import type { useApplicationForm } from "@/Components/ReuseableComponent/JobApplicationForm/hooks/useApplicationForm";

type NameFieldProps = Pick<
  ReturnType<typeof useApplicationForm>,
  | "formData" | "handleChange"
>;

export default function NameField({ formData, handleChange }: NameFieldProps) {
  return (
    <div className="space-y-2">
      <label className="block font-bold text-slate-700 text-sm">
        Name *
      </label>
      <input
        type="text"
        name="name"
        required
        value={formData.name}
        onChange={handleChange}
        placeholder="Enter Your name"
        className="w-full px-6 py-4 rounded-full border border-slate-200 outline-none focus:border-orange-400 focus:ring-4 focus:ring-orange-50 transition-all"
      />
    </div>
  );
}
