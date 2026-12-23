import { useState } from "react";
import clientFetchAPI from "@/utils/clientFetchAPI";
import { errMessage } from "@/lib/json";

interface UsePasswordWorkflowParams {
  setStep: (step: number) => void;
}

export function usePasswordWorkflow({ setStep }: UsePasswordWorkflowParams) {
  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<unknown>("");

  const handleUpdatePassword = async () => {
    if (!currentPassword) {
      setError("Current password is required");
      return;
    }
    if (!newPassword || !confirmPassword) {
      setError("All fields are required");
      return;
    }
    if (newPassword !== confirmPassword) {
      setError("Passwords do not match");
      return;
    }
    if (newPassword.length < 8) {
      setError("Password must be at least 8 characters");
      return;
    }

    setLoading(true);
    setError("");
    try {
      await clientFetchAPI("/customer/change-password", "POST", {
        current_password: currentPassword,
        password: newPassword,
        password_confirmation: confirmPassword,
      });
      setStep(2);
    } catch (err) {
      setError(errMessage(err) || "Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  return {
    error, currentPassword, setCurrentPassword, newPassword, setNewPassword,
    confirmPassword, setConfirmPassword, handleUpdatePassword, loading,
  };
}
