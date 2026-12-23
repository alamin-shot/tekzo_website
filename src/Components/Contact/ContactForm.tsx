"use client";

import { MessageSquare, CheckCircle2, AlertCircle } from "lucide-react";
import { nodeOf } from "@/lib/render";
import { useContactForm } from "@/Components/Contact/ContactForm/hooks/useContactForm";
import NameForm from "@/Components/Contact/ContactForm/NameForm";

export default function ContactForm() {
  const contactForm = useContactForm();
  const { state, formKey } = contactForm;

  return (
    <div className="lg:col-span-2 bg-dark p-6 sm:p-8 lg:p-10 my-rounded border border-gray-100 shadow-sm">
      {/* Badge & Heading */}
      <div className="mb-6">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white text-secondary text-xs font-bold uppercase tracking-wider mb-2.5 border border-gray-200/70 shadow-2xs">
          <MessageSquare size={13} className="text-secondary" />
          Send a Message
        </div>
        <h2 className="text-2xl sm:text-3xl font-extrabold text-gray-900 tracking-tight">
          Leave Us a Message
        </h2>
        <p className="text-xs sm:text-sm text-gray-500 mt-1 font-medium">
          Have a question or request? Fill out the form below and our team will get back to you promptly.
        </p>
      </div>

      {/* Success / Error Notification */}
      {nodeOf(state.message && (
        <div
          className={`mb-6 p-4 rounded-xl text-sm font-medium flex items-start gap-3 transition-all ${
            state.success
              ? "bg-emerald-50 text-emerald-800 border border-emerald-200"
              : "bg-red-50 text-red-800 border border-red-200"
          }`}
        >
          {state.success ? (
            <CheckCircle2 size={20} className="text-emerald-600 shrink-0 mt-0.5" />
          ) : (
            <AlertCircle size={20} className="text-red-600 shrink-0 mt-0.5" />
          )}
          <span>{nodeOf(state.message)}</span>
        </div>
      ))}

      <NameForm key={formKey} contactForm={contactForm} />
    </div>
  );
}