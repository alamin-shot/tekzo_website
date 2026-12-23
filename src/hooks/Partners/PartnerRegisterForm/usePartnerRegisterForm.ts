import { useState } from "react";

export function usePartnerRegisterForm() {
  const [, setFormData] = useState<unknown>(null);

  return { setFormData };
}
