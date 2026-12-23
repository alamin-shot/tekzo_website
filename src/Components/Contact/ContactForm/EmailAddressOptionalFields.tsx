import { nodeOf } from "@/lib/render";
import { rec, itemAt } from "@/lib/json";
import type { useContactForm } from "@/Components/Contact/ContactForm/hooks/useContactForm";

type EmailAddressOptionalFieldsProps = Pick<
  ReturnType<typeof useContactForm>,
  | "fields" | "handleChange" | "state"
>;

export default function EmailAddressOptionalFields({ fields, handleChange, state }: EmailAddressOptionalFieldsProps) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
      <div className="flex flex-col gap-1.5">
        <label className="text-xs font-bold uppercase tracking-wider text-gray-700">
          Email Address <span className="text-gray-400 normal-case font-medium tracking-normal">(optional)</span>
        </label>
        <input
          type="email"
          name="email"
          value={fields.email}
          onChange={handleChange}
          placeholder="e.g. john@example.com"
          className="bg-white border border-gray-200/90 p-3.5 rounded-xl text-sm text-gray-900 placeholder:text-gray-400 font-medium focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all shadow-2xs"
        />
        {nodeOf(rec(state.errors)?.email && (
          <p className="text-xs font-semibold text-red-500 mt-0.5">
            {nodeOf(itemAt(rec(state.errors)?.email, 0))}
          </p>
        ))}
      </div>

      <div className="flex flex-col gap-1.5">
        <label className="text-xs font-bold uppercase tracking-wider text-gray-700">
          Subject <span className="text-gray-400 normal-case font-medium tracking-normal">(optional)</span>
        </label>
        <input
          type="text"
          name="subject"
          value={fields.subject}
          onChange={handleChange}
          placeholder="How can we help you?"
          className="bg-white border border-gray-200/90 p-3.5 rounded-xl text-sm text-gray-900 placeholder:text-gray-400 font-medium focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all shadow-2xs"
        />
        {nodeOf(rec(state.errors)?.subject && (
          <p className="text-xs font-semibold text-red-500 mt-0.5">
            {nodeOf(itemAt(rec(state.errors)?.subject, 0))}
          </p>
        ))}
      </div>
    </div>
  );
}
