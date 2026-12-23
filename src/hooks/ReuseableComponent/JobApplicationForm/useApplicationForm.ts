import { useApplicationFormState } from "@/hooks/ReuseableComponent/JobApplicationForm/useApplicationFormState";
import { useApplicationFormSubmit } from "@/hooks/ReuseableComponent/JobApplicationForm/useApplicationFormSubmit";

interface UseApplicationFormParams {
  slug: unknown;
}

export function useApplicationForm({ slug }: UseApplicationFormParams) {
  const applicationFormState = useApplicationFormState();
  const { showModal, setAnimate, formData, setShowModal, animate, error, loading } = applicationFormState;

  const { handleSubmit, handleChange } = useApplicationFormSubmit({ applicationFormState, slug });

  const closeModal = () => {
    setAnimate(false);
    setTimeout(() => setShowModal(false), 300);
  };

  return { showModal, animate, closeModal, handleSubmit, formData, handleChange, error, loading };
}
