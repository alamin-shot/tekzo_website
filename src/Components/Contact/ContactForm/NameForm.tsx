import NameFields from "@/Components/Contact/ContactForm/NameFields";
import EmailAddressOptionalFields from "@/Components/Contact/ContactForm/EmailAddressOptionalFields";
import { nodeOf } from "@/lib/render";
import { rec, itemAt } from "@/lib/json";
import { Loader2, Send } from "lucide-react";
import type { useContactForm } from "@/Components/Contact/ContactForm/hooks/useContactForm";

interface NameFormProps {
  contactForm: ReturnType<typeof useContactForm>;
}

export default function NameForm({ contactForm }: NameFormProps) {
  const { formAction, fields, handleChange, state, isPending } = contactForm;

  return (
    <form action={formAction} className="space-y-5">
      <NameFields fields={fields} handleChange={handleChange} state={state} />

      <EmailAddressOptionalFields
        fields={fields}
        handleChange={handleChange}
        state={state}
      />

      <div className="flex flex-col gap-1.5">
        <label className="text-xs font-bold uppercase tracking-wider text-gray-700">
          Your Message <span className="text-primary">*</span>
        </label>
        <textarea
          name="message"
          required
          rows={6}
          value={fields.message}
          onChange={handleChange}
          placeholder="Write your detailed query or message here..."
          className="bg-white border border-gray-200/90 p-3.5 rounded-xl text-sm text-gray-900 placeholder:text-gray-400 font-medium focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all shadow-2xs resize-none"
        />
        {nodeOf(rec(state.errors)?.message && (
          <p className="text-xs font-semibold text-red-500 mt-0.5">
            {nodeOf(itemAt(rec(state.errors)?.message, 0))}
          </p>
        ))}
      </div>

      <div className="pt-2">
        <button
          type="submit"
          disabled={isPending}
          className="inline-flex items-center justify-center gap-2.5 bg-primary hover:bg-primary/90 text-white font-bold text-sm sm:text-base py-3.5 px-8 rounded-xl shadow-md hover:shadow-lg active:scale-98 transition-all duration-200 disabled:opacity-60 disabled:cursor-not-allowed cursor-pointer"
        >
          {isPending ? (
            <>
              <Loader2 size={18} className="animate-spin" />
              Sending Message...
            </>
          ) : (
            <>
              <Send size={18} />
              Send Message
            </>
          )}
        </button>
      </div>
    </form>
  );
}
