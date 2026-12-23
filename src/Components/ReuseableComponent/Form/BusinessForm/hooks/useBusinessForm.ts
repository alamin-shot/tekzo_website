import { useState, type ChangeEvent, type FormEvent } from "react";
import type { BusinessFormData, StringMap, FlagMap } from "@/types/props/content";
import {
  initialFormData,
  initialFileNames,
} from "@/Components/ReuseableComponent/Form/BusinessForm/businessForm.data";
import { validateForm } from "@/Components/ReuseableComponent/Form/BusinessForm/businessForm.helpers";

interface UseBusinessFormParams {
  setData: (data: BusinessFormData) => void;
}

export function useBusinessForm({ setData }: UseBusinessFormParams) {
  const [formData, setFormData] = useState<BusinessFormData>(initialFormData);
  const [fileNames, setFileNames] = useState<StringMap>(initialFileNames);
  const [errors, setErrors] = useState<StringMap>({});
  const [showSuccessPopup, setShowSuccessPopup] = useState(false);
  const [shakeFields, setShakeFields] = useState<FlagMap>({});
  const [submitAttempted, setSubmitAttempted] = useState(false);

  const handleTextChange = (e: ChangeEvent<HTMLInputElement>) => {
    const { name, value, type, checked } = e.target;
    const newVal = type === "checkbox" ? checked : value;
    const updatedData = { ...formData, [name]: newVal };
    setFormData(updatedData);
    // Only re-validate after first submit attempt
    if (submitAttempted) {
      setErrors(validateForm(updatedData));
    }
  };

  const handleFileChange = (e: ChangeEvent<HTMLInputElement>) => {
    const { name, files } = e.target;
    // `files[0]` threw for a null FileList (never null on a file input); kept
    if (!files) throw new TypeError("Cannot read properties of null (reading '0')");
    const file = files[0] || null;
    const updatedData = { ...formData, [name]: file };
    setFormData(updatedData);
    setFileNames((prev) => ({ ...prev, [name]: file ? file.name : "" }));
    if (submitAttempted) {
      setErrors(validateForm(updatedData));
    }
  };

  const triggerShake = (fieldNames: string[]) => {
    const shakeMap: FlagMap = {};
    fieldNames.forEach((n) => (shakeMap[n] = true));
    setShakeFields(shakeMap);
    setTimeout(() => setShakeFields({}), 600);
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmitAttempted(true);
    const validationErrors = validateForm(formData);
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length > 0) {
      triggerShake(Object.keys(validationErrors));
      const firstKey = Object.keys(validationErrors)[0];
      const el = document.getElementById(firstKey);
      if (el) el.scrollIntoView({ behavior: "smooth", block: "center" });
      return;
    }

    setData(formData);
    setShowSuccessPopup(true);
  };

  const handleClosePopup = () => {
    setShowSuccessPopup(false);
    setFormData(initialFormData);
    setFileNames(initialFileNames);
    setErrors({});
    setSubmitAttempted(false);
  };

  // Only show errors after submit was attempted
  const hasError = (name: string) => submitAttempted && errors[name];

  const inputClass = (name: string) => ["text-input", hasError(name) && "input-error", shakeFields[name] && "shake"].filter(Boolean).join(" ");

  const uploadCardClass = (name: string) => ["upload-card", hasError(name) && "upload-card-error", shakeFields[name] && "shake"].filter(Boolean).join(" ");

  const errorCount = Object.keys(errors).length;
  const isSubmitDisabled = !formData.agreedToPolicy;

  return {
    submitAttempted, errorCount, handleSubmit, hasError, inputClass, formData,
    handleTextChange, errors, uploadCardClass, handleFileChange, fileNames,
    isSubmitDisabled, showSuccessPopup, handleClosePopup,
  };
}
