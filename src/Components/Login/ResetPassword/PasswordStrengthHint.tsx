import type { useForgotPassword } from "@/Components/Login/ResetPassword/hooks/useForgotPassword";

type PasswordStrengthHintProps = Pick<ReturnType<typeof useForgotPassword>, "password">;

export default function PasswordStrengthHint({ password }: PasswordStrengthHintProps) {
  return (
    <div className="flex gap-1 mt-1 mb-2">
      {[1, 2, 3].map((level) => (
        <div
          key={level}
          className={`h-1 flex-1 rounded-full transition-all duration-300 ${
                        password.length >= level * 4
                          ? level === 1
                            ? "bg-red-400"
                            : level === 2
                              ? "bg-amber-400"
                              : "bg-green-500"
                          : "bg-slate-200"
                      }`}
        />
      ))}
      <span className="text-xs text-slate-400 ml-1 self-center">
        {password.length < 4
          ? "Weak"
          : password.length < 8
            ? "Fair"
            : "Good"}
      </span>
    </div>
  );
}
