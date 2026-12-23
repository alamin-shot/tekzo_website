import { LockIcon } from "@/Components/Login/ResetPassword/LockIcon";
import { nodeOf } from "@/lib/render";
import { Spinner } from "@/Components/Login/ResetPassword/Spinner";
import type { useForgotPassword } from "@/Components/Login/ResetPassword/hooks/useForgotPassword";

interface EmailStepProps {
  forgotPassword: ReturnType<typeof useForgotPassword>;
  emailError: unknown;
}

export default function EmailStep({ forgotPassword, emailError }: EmailStepProps) {
  const { email, setEmail, setEmailError, loading, handleSendCode } = forgotPassword;

  return (
    <div className="animate-in fade-in slide-in-from-bottom-2 duration-300">
      <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-5">
        <LockIcon className="w-5 h-5 text-primary" />
      </div>
      <h1 className="text-xl font-semibold text-center text-slate-900 mb-1.5">
        Forgot password?
      </h1>
      <p className="text-sm text-slate-500 text-center leading-relaxed mb-7">
        Enter the email address linked to your account and we&apos;ll send
        you a verification code.
      </p>

      <label
        className="block text-xs font-medium text-slate-600 mb-1.5"
        htmlFor="fp-email"
      >
        Email address
      </label>
      <input
        id="fp-email"
        type="email"
        autoComplete="email"
        placeholder="you@example.com"
        value={email}
        onChange={(e) => {
          setEmail(e.target.value);
          if (emailError) setEmailError("");
        }}
        onKeyDown={(e) =>
          e.key === "Enter" && !loading && handleSendCode()
        }
        className={`w-full h-11 px-3 text-sm rounded-xl border bg-slate-50 text-slate-900 outline-none transition-all
                focus:bg-white focus:ring-2 focus:ring-primary/20 focus:border-primary
                ${
                  emailError
                    ? "border-red-400 bg-red-50 focus:ring-red-100 focus:border-red-400"
                    : "border-slate-200 hover:border-slate-300"
                }`}
      />
      <div className="min-h-[18px] mt-1.5">
        {nodeOf(emailError && (
          <p className="text-xs text-red-500">{nodeOf(emailError)}</p>
        ))}
      </div>

      <button
        onClick={handleSendCode}
        disabled={loading}
        className="w-full h-11 mt-3 rounded-xl bg-primary text-white text-sm font-semibold
        hover:bg-primary/90 active:scale-[0.99] transition-all cursor-pointer disabled:opacity-70 disabled:cursor-not-allowed flex items-center justify-center gap-2"
      >
        {loading && <Spinner />}
        {loading ? "Sending..." : "Send verification code"}
      </button>

      <div className="text-center mt-4">
        <a
          href="/login"
          className="text-xs text-primary hover:underline underline-offset-2"
        >
          ← Back to sign in
        </a>
      </div>
    </div>
  );
}
