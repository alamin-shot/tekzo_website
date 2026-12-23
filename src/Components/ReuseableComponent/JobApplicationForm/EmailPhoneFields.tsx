import type { useApplicationForm } from "@/Components/ReuseableComponent/JobApplicationForm/hooks/useApplicationForm";

type EmailPhoneFieldsProps = Pick<
  ReturnType<typeof useApplicationForm>,
  | "formData" | "handleChange"
>;

export default function EmailPhoneFields({ formData, handleChange }: EmailPhoneFieldsProps) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
      <div className="space-y-2">
        <label className="block font-bold text-slate-700 text-sm">
          Email *
        </label>
        <input
          type="email"
          name="email"
          required
          value={formData.email}
          onChange={handleChange}
          placeholder="Enter Your Email"
          className="w-full px-6 py-4 rounded-full border border-slate-200 outline-none focus:border-orange-400 focus:ring-4 focus:ring-orange-50 transition-all"
        />
      </div>
      <div className="space-y-2">
        <label className="block font-bold text-slate-700 text-sm">
          Phone *
        </label>
        <input
          type="tel"
          name="phone"
          required
          value={formData.phone}
          onChange={handleChange}
          placeholder="Enter Your Phone Number"
          className="w-full px-6 py-4 rounded-full border border-slate-200 outline-none focus:border-orange-400 focus:ring-4 focus:ring-orange-50 transition-all"
        />
      </div>
    </div>
  );
}
