import { useForgotPasswordState } from "@/hooks/Login/ResetPassword/useForgotPasswordState";
import { useForgotPasswordSendCode } from "@/hooks/Login/ResetPassword/useForgotPasswordSendCode";
import { useForgotPasswordVerify } from "@/hooks/Login/ResetPassword/useForgotPasswordVerify";
import { useForgotPasswordResetPassword } from "@/hooks/Login/ResetPassword/useForgotPasswordResetPassword";

export function useForgotPassword() {
  const forgotPasswordState = useForgotPasswordState();
  const {
    timerRef, email, setEmailError, setStep, otpRefs, otp, setOtp, setOtpError,
    setPasswordError, password, passwordConfirm, step, setEmail, emailError, loading,
    otpError, timerActive, timer, resendVisible, showPass, setPassword, passwordError,
    setShowPass, showPassConfirm, setPasswordConfirm, setShowPassConfirm,
  } = forgotPasswordState;

  const { startTimer, handleSendCode } = useForgotPasswordSendCode({ forgotPasswordState });

  const { handleOtpPaste, handleOtpChange, handleOtpKeyDown, handleVerify, handleResend } = useForgotPasswordVerify({ forgotPasswordState, startTimer });

  const { totalSteps, isOtpFull, handleResetPassword } = useForgotPasswordResetPassword({ forgotPasswordState });

  return {
    totalSteps, step, email, setEmail, emailError, setEmailError, loading, handleSendCode,
    handleOtpPaste, otp, otpRefs, handleOtpChange, handleOtpKeyDown, otpError,
    handleVerify, isOtpFull, timerActive, timer, resendVisible, handleResend, setStep,
    setOtp, setOtpError, timerRef, showPass, password, setPassword, passwordError,
    setPasswordError, setShowPass, showPassConfirm, passwordConfirm, setPasswordConfirm,
    handleResetPassword, setShowPassConfirm,
  };
}
