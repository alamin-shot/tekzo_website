import type { useForgotPassword } from "@/Components/Login/ResetPassword/hooks/useForgotPassword";

interface OtpInputsProps {
  forgotPassword: ReturnType<typeof useForgotPassword>;
}

export default function OtpInputs({ forgotPassword }: OtpInputsProps) {
  const {
    handleOtpPaste, otp, otpRefs, handleOtpChange, handleOtpKeyDown, otpError,
  } = forgotPassword;

  return (
    <div
      className="flex gap-2 justify-center"
      onPaste={handleOtpPaste}
    >
      {otp.map((digit, i) => (
        <input
          key={i}
          ref={(el) => {
            otpRefs.current[i] = el;
          }}
          type="text"
          inputMode="numeric"
          maxLength={1}
          value={digit}
          onChange={(e) => handleOtpChange(i, e.target.value)}
          onKeyDown={(e) => handleOtpKeyDown(i, e)}
          className={`w-11 h-13 text-center text-lg font-semibold rounded-xl border outline-none transition-all
                    focus:ring-2 text-slate-900
                    ${
                      otpError
                        ? "border-red-400 bg-red-50 focus:ring-red-100"
                        : digit
                          ? "border-primary bg-primary/5 focus:ring-primary/20"
                          : "border-slate-200 bg-slate-50 hover:border-slate-300 focus:border-primary focus:bg-white focus:ring-primary/20"
                    }`}
        />
      ))}
    </div>
  );
}
