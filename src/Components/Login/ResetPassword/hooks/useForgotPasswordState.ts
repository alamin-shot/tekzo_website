import { useState, useRef } from "react";
import { STEPS } from "@/Components/Login/ResetPassword/resetPassword.data";
import type { IntervalHandle } from "@/types/props/checkout";

export function useForgotPasswordState() {
  const [step, setStep] = useState(STEPS.EMAIL);
  const [email, setEmail] = useState("");
  const [emailError, setEmailError] = useState<unknown>("");
  const [otp, setOtp] = useState(["", "", "", "", "", ""]);
  const [otpError, setOtpError] = useState<unknown>("");
  const [password, setPassword] = useState("");
  const [passwordConfirm, setPasswordConfirm] = useState("");
  const [passwordError, setPasswordError] = useState<unknown>("");
  const [showPass, setShowPass] = useState(false);
  const [showPassConfirm, setShowPassConfirm] = useState(false);
  const [timer, setTimer] = useState(60);
  const [timerActive, setTimerActive] = useState(false);
  const [resendVisible, setResendVisible] = useState(false);
  const [loading, setLoading] = useState(false);
  const otpRefs = useRef<(HTMLInputElement | null)[]>([]);
  const timerRef = useRef<IntervalHandle | null>(null);

  return {
    setTimer, setTimerActive, setResendVisible, timerRef, email, setEmailError, setLoading,
    setStep, otpRefs, otp, setOtp, setOtpError, setPasswordError, password,
    passwordConfirm, step, setEmail, emailError, loading, otpError, timerActive, timer,
    resendVisible, showPass, setPassword, passwordError, setShowPass, showPassConfirm,
    setPasswordConfirm, setShowPassConfirm,
  };
}
