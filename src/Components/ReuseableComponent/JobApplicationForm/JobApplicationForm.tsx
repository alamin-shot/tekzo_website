"use client";

import Banner from "../Banner";
import type { JobApplicationFormProps } from "@/types/props/content";
import { useApplicationForm } from "@/Components/ReuseableComponent/JobApplicationForm/hooks/useApplicationForm";
import ApplicationReceivedFields from "@/Components/ReuseableComponent/JobApplicationForm/ApplicationReceivedFields";

export default function ApplicationForm({ slug }: JobApplicationFormProps) {
  const applicationForm = useApplicationForm({ slug });

  return (
    <div className="">
      <Banner
        image={"/loginPage/contact-about-bg.webp"}
        title={"Application Form"}
      />

      <ApplicationReceivedFields applicationForm={applicationForm} />
    </div>
  );
}
