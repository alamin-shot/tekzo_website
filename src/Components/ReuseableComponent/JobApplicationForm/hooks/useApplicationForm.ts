import { useApplicationFormState } from "@/Components/ReuseableComponent/JobApplicationForm/hooks/useApplicationFormState";
import { useApplicationFormSubmit } from "@/Components/ReuseableComponent/JobApplicationForm/hooks/useApplicationFormSubmit";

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
