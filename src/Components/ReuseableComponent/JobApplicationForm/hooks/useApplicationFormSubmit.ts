import { useEffect, type ChangeEvent, type FormEvent } from "react";
import { rec, firstErrorOf } from "@/lib/json";
import type { useApplicationFormState } from "@/Components/ReuseableComponent/JobApplicationForm/hooks/useApplicationFormState";

interface UseApplicationFormSubmitParams {
  applicationFormState: ReturnType<typeof useApplicationFormState>;
  slug: unknown;
}

export function useApplicationFormSubmit({ applicationFormState, slug }: UseApplicationFormSubmitParams) {
  const { showModal, setAnimate, setFormData, setError, setLoading, formData, setShowModal } = applicationFormState;

  useEffect(() => {
    if (showModal) {
      const timer = setTimeout(() => setAnimate(true), 10);
      return () => clearTimeout(timer);
    }
  }, [setAnimate, showModal]);

  const handleChange = (e: ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    // only inputs have `files` (null for non-file inputs, undefined elsewhere)
    const files = e.target instanceof HTMLInputElement ? e.target.files : undefined;
    setFormData((prev) => ({ ...prev, [name]: files ? files[0] : value }));
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      const data = new FormData();
      data.append("_endpoint", `/job-apply/${String(slug)}`);
      data.append("name", formData.name);
      data.append("email", formData.email);
      data.append("phone", formData.phone);
      data.append("gender", formData.gender);
      data.append("age", formData.age);
      if (formData.skills) data.append("skills", formData.skills);
      if (formData.reason_of_join)
        data.append("reason_of_join", formData.reason_of_join);
      if (formData.choos_reason)
        data.append("choos_reason", formData.choos_reason);
      if (formData.cv) data.append("cv", formData.cv);
      if (formData.photo) data.append("photo", formData.photo);

      const res = await fetch("/api/client-fetch", {
        method: "POST",
        body: data,
      });

      const json: unknown = await res.json();

      if (!res.ok) {
        const msg =
          rec(json)?.message ||
          firstErrorOf(rec(json)?.errors) ||
          "Submission failed.";
        setError(msg);
        return;
      }

      setFormData({
        name: "",
        email: "",
        phone: "",
        gender: "",
        age: "",
        skills: "",
        reason_of_join: "",
        choos_reason: "",
        photo: null,
        cv: null,
      });
      setShowModal(true);
    } catch {
      setError("Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return { handleSubmit, handleChange };
}
