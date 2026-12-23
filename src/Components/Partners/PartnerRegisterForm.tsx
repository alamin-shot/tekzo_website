"use client";

import Form from "@/Components/ReuseableComponent/Form/BusinessForm";
import { usePartnerRegisterForm } from "@/Components/Partners/PartnerRegisterForm/hooks/usePartnerRegisterForm";

interface PartnerRegisterFormProps {
  title: string;
}

// Client boundary for the partner pages: owns the submitted form data so the
// pages themselves can stay Server Components.
export default function PartnerRegisterForm({ title }: PartnerRegisterFormProps) {
  const { setFormData } = usePartnerRegisterForm();

  return <Form title={title} setData={setFormData} />;
}
