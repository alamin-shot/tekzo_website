import { useState, type ChangeEvent } from "react";
import type { PasswordFormField } from "@/types/props/dashboard";
import clientFetchAPI from "@/utils/clientFetchAPI";
import { rec, errMessage } from "@/lib/json";

interface UsePasswordWorkflowParams {
  user: unknown;
  setStep: (step: number) => void;
}

export function usePasswordWorkflow({ user, setStep }: UsePasswordWorkflowParams) {
  const [form, setForm] = useState({
    current_password: "",
    password: "",
    password_confirmation: "",
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<unknown>("");

  const handleChange = (field: PasswordFormField) => (e: ChangeEvent<HTMLInputElement>) =>
    setForm((prev) => ({ ...prev, [field]: e.target.value }));

  const handleSubmit = async () => {
    if (!form.current_password || !form.password || !form.password_confirmation)
      return;
    setLoading(true);
    setError("");
    try {
      await clientFetchAPI("/customer/change-password", "POST", {
        name: rec(user)?.name,
        ...form,
      });
      setStep(2);
    } catch (err) {
      setError(errMessage(err) || "Failed to update password");
    } finally {
      setLoading(false);
    }
  };

  return { form, handleChange, error, handleSubmit, loading };
}
