import { useState } from "react";
import type { JobApplicationData } from "@/types/props/content";

export function useApplicationFormState() {
  const [showModal, setShowModal] = useState(false);
  const [animate, setAnimate] = useState(false);
  const [loading, setLoading] = useState(false);
  // holds the raw API message
  const [error, setError] = useState<unknown>("");

  const [formData, setFormData] = useState<JobApplicationData>({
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

  return {
    showModal, setAnimate, setFormData, setError, setLoading, formData, setShowModal,
    animate, error, loading,
  };
}
