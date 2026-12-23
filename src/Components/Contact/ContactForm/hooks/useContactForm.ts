import { useActionState, useState, type ChangeEvent, useEffect } from "react";
import { submitContactForm } from "@/Components/Contact/actions";
import { initialState } from "@/Components/Contact/ContactForm/contactForm.data";
import type { ContactFields } from "@/types/props/content";

export function useContactForm() {
  const [state, formAction, isPending] = useActionState(
    submitContactForm,
    initialState
  );

  const [fields, setFields] = useState<ContactFields>({
    name: "",
    phone: "",
    email: "",
    subject: "",
    message: "",
  });

  const handleChange = (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFields((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  // Clear fields only on success
  const formKey = state.success ? "reset" : "active";

  useEffect(() => {
    if (state.success) {
      setTimeout(() => {
        setFields({ name: "", phone: "", email: "", subject: "", message: "" });
      }, 0);
    }
  }, [state.success]);

  return { state, formKey, formAction, fields, handleChange, isPending };
}
