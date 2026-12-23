"use client";

import Banner from "@/Components/ReuseableComponent/Banner";
import { useForgotPassword } from "@/Components/Login/ResetPassword/hooks/useForgotPassword";
import ResetPasswordCard from "@/Components/Login/ResetPassword/ResetPasswordCard";

export default function ForgotPassword() {
  const forgotPassword = useForgotPassword();
  return (
    <div className="">
      <Banner
        image={"/loginPage/contact-about-bg.webp"}
        title={"reset password"}
      />
      <ResetPasswordCard forgotPassword={forgotPassword} />
    </div>
  );
}

