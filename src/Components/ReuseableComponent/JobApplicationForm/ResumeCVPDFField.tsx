import { FileText } from "lucide-react";
import type { useApplicationForm } from "@/Components/ReuseableComponent/JobApplicationForm/hooks/useApplicationForm";

type ResumeCVPDFFieldProps = Pick<
  ReturnType<typeof useApplicationForm>,
  | "handleChange" | "formData"
>;

export default function ResumeCVPDFField({ handleChange, formData }: ResumeCVPDFFieldProps) {
  return (
    <div className="space-y-2">
      <label className="block font-bold text-slate-700 text-sm">
        Resume / CV (PDF, DOC, DOCX — max 2mb) *
      </label>
      <div className="relative group">
        <input
          type="file"
          name="cv"
          required
          accept=".pdf,.doc,.docx"
          onChange={handleChange}
          className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-10"
        />
        <div className="flex items-center px-6 py-4 rounded-full border border-slate-200 text-slate-400 group-hover:border-orange-300 transition-all">
          <FileText
            size={20}
            className="text-slate-800 mr-3 shrink-0"
          />
          <span className="text-sm truncate">
            {formData.cv ? formData.cv.name : "Upload PDF / DOC"}
          </span>
        </div>
      </div>
    </div>
  );
}
