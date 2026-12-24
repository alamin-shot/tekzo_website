import { Eye, EyeOff } from "lucide-react";
import { nodeOf } from "@/lib/render";
import Link from "next/link";
import type { useLogin } from "@/hooks/Login/useLogin";

interface PasswordFieldProps {
  login: ReturnType<typeof useLogin>;
  passwordError: unknown;
}

export default function PasswordField({ login, passwordError }: PasswordFieldProps) {
  const {
    inputRef, showPassword, fields, handleChange, toggleVisibility, setShowPassword,
    isLogin,
  } = login;

  return (
    <div className="flex flex-col space-y-2">
      <label className="text-gray-500 text-sm ml-1">Password</label>
      <div className="relative w-full">
        <input
          ref={inputRef}
          name="password"
          type={showPassword ? "text" : "password"}
          required
          value={fields.password}
          onChange={handleChange}
          className="bg-white lg:bg-[#f3f2f7] rounded-xl px-4 py-3 w-full focus:outline outline-[#18c5a8] duration-200"
          placeholder="••••••••"
        />
        <button
          type="button"
          onMouseDown={(e) => toggleVisibility(e, inputRef, setShowPassword)}
          aria-label={showPassword ? "Hide password" : "Show password"}
          className="absolute right-3 top-1/2 -translate-y-1/2 p-1 text-gray-400 hover:text-[#18c5a8]"
        >
          {showPassword ? <Eye size={20} /> : <EyeOff size={20} />}
        </button>
      </div>
      {passwordError ? <p className="text-xs text-red-500">{nodeOf(passwordError)}</p> : nodeOf(passwordError)}
      {isLogin && (
        <div className="flex justify-end">
          <Link href={"/login/reset-password"} className="text-sm font-light underline text-blue-400 cursor-pointer">
            Forgot Password?
          </Link>
        </div>
      )}
    </div>
  );
}
