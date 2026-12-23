import { nodeOf } from "@/lib/render";
import type { useLogin } from "@/Components/Login/hooks/useLogin";

type EmailMobileNumberFieldProps = Pick<
  ReturnType<typeof useLogin>,
  | "fields" | "handleChange"
> & {
  loginError: unknown;
};

export default function EmailMobileNumberField({ fields, handleChange, loginError }: EmailMobileNumberFieldProps) {
  return (
    <div className="flex flex-col space-y-2">
      <label htmlFor="login" className="text-gray-500 text-sm ml-1">Email or mobile number</label>
      <input
        id="login"
        name="login"
        type="text"
        autoComplete="username"
        required
        value={fields.login}
        onChange={handleChange}
        className="bg-white lg:bg-[#f3f2f7] rounded-xl px-4 py-3 focus:outline outline-[#18c5a8] duration-200"
        placeholder="john@doe.com or 01XXXXXXXXX"
      />
      {loginError ? <p className="text-xs text-red-500">{nodeOf(loginError)}</p> : nodeOf(loginError)}
    </div>
  );
}
