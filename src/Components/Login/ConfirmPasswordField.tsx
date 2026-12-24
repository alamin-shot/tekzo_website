import { Eye, EyeOff } from "lucide-react";
import type { useLogin } from "@/hooks/Login/useLogin";

interface ConfirmPasswordFieldProps {
  login: ReturnType<typeof useLogin>;
}

export default function ConfirmPasswordField({ login }: ConfirmPasswordFieldProps) {
  const {
    confirmPassRef, showConfirmPassword, fields, handleChange, toggleVisibility,
    setShowConfirmPassword,
  } = login;

  return (
    <div className="flex flex-col space-y-2">
      <label className="text-gray-500 text-sm ml-1">Confirm Password</label>
      <div className="relative w-full">
        <input
          ref={confirmPassRef}
          name="confirmPassword"
          type={showConfirmPassword ? "text" : "password"}
          required
          value={fields.confirmPassword}
          onChange={handleChange}
          className="bg-white lg:bg-[#f3f2f7] rounded-xl px-4 py-3 w-full focus:outline outline-[#18c5a8] duration-200"
          placeholder="••••••••"
        />
        <button
          type="button"
          onMouseDown={(e) => toggleVisibility(e, confirmPassRef, setShowConfirmPassword)}
          aria-label={showConfirmPassword ? "Hide password" : "Show password"}
          className="absolute right-3 top-1/2 -translate-y-1/2 p-1 text-gray-400 hover:text-[#18c5a8]"
        >
          {showConfirmPassword ? <Eye size={20} /> : <EyeOff size={20} />}
        </button>
      </div>
    </div>
  );
}
