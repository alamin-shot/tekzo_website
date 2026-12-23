import { useForgotPasswordState } from "@/Components/Login/ResetPassword/hooks/useForgotPasswordState";
import { useForgotPasswordSendCode } from "@/Components/Login/ResetPassword/hooks/useForgotPasswordSendCode";
import { useForgotPasswordVerify } from "@/Components/Login/ResetPassword/hooks/useForgotPasswordVerify";
import { useForgotPasswordResetPassword } from "@/Components/Login/ResetPassword/hooks/useForgotPasswordResetPassword";

export function useForgotPassword() {
  const forgotPasswordState = useForgotPasswordState();
  const {
    timerRef, email, setEmailError, setStep, otpRefs, otp, setOtp, setOtpError,
    setPasswordError, password, passwordConfirm, step, setEmail, emailError, loading,
    otpError, timerActive, timer, resendVisible, showPass, setPassword, passwordError,
    setShowPass, showPassConfirm, setPasswordConfirm, setShowPassConfirm,
  } = forgotPasswordState;

  const { safePost, startTimer, handleSendCode } = useForgotPasswordSendCode({ forgotPasswordState });

  const { handleOtpPaste, handleOtpChange, handleOtpKeyDown, handleVerify, handleResend } = useForgotPasswordVerify({ forgotPasswordState, safePost, startTimer });

  const { totalSteps, isOtpFull, handleResetPassword } = useForgotPasswordResetPassword({ forgotPasswordState, safePost });

  return {
    totalSteps, step, email, setEmail, emailError, setEmailError, loading, handleSendCode,
    handleOtpPaste, otp, otpRefs, handleOtpChange, handleOtpKeyDown, otpError,
    handleVerify, isOtpFull, timerActive, timer, resendVisible, handleResend, setStep,
    setOtp, setOtpError, timerRef, showPass, password, setPassword, passwordError,
    setPasswordError, setShowPass, showPassConfirm, passwordConfirm, setPasswordConfirm,
    handleResetPassword, setShowPassConfirm,
  };
}
