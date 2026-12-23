import NameField from "@/Components/ReuseableComponent/JobApplicationForm/NameField";
import EmailPhoneFields from "@/Components/ReuseableComponent/JobApplicationForm/EmailPhoneFields";
import PhotoFields from "@/Components/ReuseableComponent/JobApplicationForm/PhotoFields";
import SkillsField from "@/Components/ReuseableComponent/JobApplicationForm/SkillsField";
import ResumeCVPDFField from "@/Components/ReuseableComponent/JobApplicationForm/ResumeCVPDFField";
import { nodeOf } from "@/lib/render";
import { Loader2 } from "lucide-react";
import type { useApplicationForm } from "@/Components/ReuseableComponent/JobApplicationForm/hooks/useApplicationForm";

type NameFormProps = Pick<
  ReturnType<typeof useApplicationForm>,
  | "handleSubmit" | "formData" | "handleChange" | "loading"
> & {
  error: unknown;
};

export default function NameForm({ handleSubmit, formData, handleChange, error, loading }: NameFormProps) {
  return (
    <form onSubmit={handleSubmit} className="p- lg:p-12 space-y-8">
      {/* Name */}
      <NameField formData={formData} handleChange={handleChange} />

      {/* Email & Phone */}
      <EmailPhoneFields formData={formData} handleChange={handleChange} />

      {/* Photo, Gender, Age */}
      <PhotoFields handleChange={handleChange} formData={formData} />

      <SkillsField formData={formData} handleChange={handleChange} />

      <div className="space-y-2">
        <label className="block font-bold text-slate-700 text-sm">
          Why Join Us?
        </label>
        <textarea
          name="reason_of_join"
          value={formData.reason_of_join}
          onChange={handleChange}
          rows={3}
          className="w-full px-6 py-4 rounded-3xl border border-slate-200 outline-none focus:border-orange-400 resize-none transition-all"
        />
      </div>

      <div className="space-y-2">
        <label className="block font-bold text-slate-700 text-sm">
          What sets you apart from others?
        </label>
        <textarea
          name="choos_reason"
          value={formData.choos_reason}
          onChange={handleChange}
          rows={3}
          className="w-full px-6 py-4 rounded-3xl border border-slate-200 outline-none focus:border-orange-400 resize-none transition-all"
        />
      </div>

      <ResumeCVPDFField handleChange={handleChange} formData={formData} />

      {nodeOf(error && (
        <p className="text-red-500 text-sm text-center">{nodeOf(error)}</p>
      ))}

      <div className="flex justify-center pt-6">
        <button
          type="submit"
          disabled={loading}
          className="bg-primary hover:bg-orange-700 disabled:opacity-60 text-white px-16 py-4 rounded-full font-bold text-lg transition-all active:scale-95 hover:-translate-y-1 flex items-center gap-2"
        >
          {loading && <Loader2 size={20} className="animate-spin" />}
          {loading ? "Submitting..." : "Submit Application"}
        </button>
      </div>
    </form>
  );
}
