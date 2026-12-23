import { nodeOf } from "@/lib/render";
import { rec, itemAt } from "@/lib/json";
import type { useContactForm } from "@/Components/Contact/ContactForm/hooks/useContactForm";

type NameFieldsProps = Pick<
  ReturnType<typeof useContactForm>,
  | "fields" | "handleChange" | "state"
>;

export default function NameFields({ fields, handleChange, state }: NameFieldsProps) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
      <div className="flex flex-col gap-1.5">
        <label className="text-xs font-bold uppercase tracking-wider text-gray-700">
          Your Name <span className="text-primary">*</span>
        </label>
        <input
          type="text"
          name="name"
          required
          value={fields.name}
          onChange={handleChange}
          placeholder="e.g. John Doe"
          className="bg-white border border-gray-200/90 p-3.5 rounded-xl text-sm text-gray-900 placeholder:text-gray-400 font-medium focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all shadow-2xs"
        />
        {nodeOf(rec(state.errors)?.name && (
          <p className="text-xs font-semibold text-red-500 mt-0.5">
            {nodeOf(itemAt(rec(state.errors)?.name, 0))}
          </p>
        ))}
      </div>

      <div className="flex flex-col gap-1.5">
        <label className="text-xs font-bold uppercase tracking-wider text-gray-700">
          Phone Number <span className="text-primary">*</span>
        </label>
        <input
          type="tel"
          name="phone"
          required
          inputMode="tel"
          autoComplete="tel"
          value={fields.phone}
          onChange={handleChange}
          placeholder="e.g. 01711223344"
          className="bg-white border border-gray-200/90 p-3.5 rounded-xl text-sm text-gray-900 placeholder:text-gray-400 font-medium focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all shadow-2xs"
        />
        {nodeOf(rec(state.errors)?.phone && (
          <p className="text-xs font-semibold text-red-500 mt-0.5">
            {nodeOf(itemAt(rec(state.errors)?.phone, 0))}
          </p>
        ))}
      </div>
    </div>
  );
}
