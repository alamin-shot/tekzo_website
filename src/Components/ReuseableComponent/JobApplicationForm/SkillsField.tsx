import type { useApplicationForm } from "@/Components/ReuseableComponent/JobApplicationForm/hooks/useApplicationForm";

type SkillsFieldProps = Pick<
  ReturnType<typeof useApplicationForm>,
  | "formData" | "handleChange"
>;

export default function SkillsField({ formData, handleChange }: SkillsFieldProps) {
  return (
    <div className="space-y-2">
      <label className="block font-bold text-slate-700 text-sm">
        Skills
      </label>
      <textarea
        name="skills"
        value={formData.skills}
        onChange={handleChange}
        rows={3}
        className="w-full px-6 py-4 rounded-3xl border border-slate-200 outline-none focus:border-orange-400 resize-none transition-all"
      />
    </div>
  );
}
