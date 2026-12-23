import type { BusinessFormData, StringMap } from "@/types/props/content";
import { FIELD_LABELS } from "@/Components/ReuseableComponent/Form/BusinessForm/businessForm.data";
import { rec } from "@/lib/json";

export function validateForm(formData: BusinessFormData): StringMap {
  const errors: StringMap = {};
  Object.keys(FIELD_LABELS).forEach((key) => {
    const val = rec(formData)?.[key];
    if (val === null || val === "" || val === undefined) {
      errors[key] = `${FIELD_LABELS[key]} is required.`;
    } else if (key === "email" && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(String(val))) {
      errors[key] = "Please enter a valid email address.";
    } else if (key === "platformUrl" && !/^https?:\/\/.+/.test(String(val))) {
      errors[key] = "URL must start with http:// or https://";
    }
  });
  return errors;
}

// `document.getElementById(id).click()` — throws when the element is missing, as before.
export const clickById = (id: string): void => {
  const el = document.getElementById(id);
  if (!el) throw new TypeError("Cannot read properties of null (reading 'click')");
  el.click();
};
