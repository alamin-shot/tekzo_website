import NameField from "@/Components/Login/NameField";
import EmailMobileNumberField from "@/Components/Login/EmailMobileNumberField";
import { nodeOf } from "@/lib/render";
import PasswordField from "@/Components/Login/PasswordField";
import ConfirmPasswordField from "@/Components/Login/ConfirmPasswordField";
import type { useLogin } from "@/Components/Login/hooks/useLogin";

interface NameFormProps {
  login: ReturnType<typeof useLogin>;
  emailError: unknown;
  phoneError: unknown;
}

export default function NameForm({ login, emailError, phoneError }: NameFormProps) {
  const {
    formAction, isLogin, redirectTo, fields, handleChange, handleInvalid, handleInput,
    nameError, loginError, passwordError, isPending,
  } = login;

  return (
    <form action={formAction} className="space-y-4 animate-in fade-in duration-500">
      {isLogin && <input type="hidden" name="redirect" value={redirectTo} />}

      {!isLogin && (
        <NameField
          fields={fields}
          handleChange={handleChange}
          handleInvalid={handleInvalid}
          handleInput={handleInput}
          nameError={nameError}
        />
      )}

      {isLogin ? (
        <EmailMobileNumberField
          fields={fields}
          handleChange={handleChange}
          loginError={loginError}
        />
      ) : (
      <div className="flex flex-col space-y-2">
        <label className="text-gray-500 text-sm ml-1">Your Email</label>
        <input
          name="email"
          type="email"
          required
          value={fields.email}
          onChange={handleChange}
          className="bg-white lg:bg-[#f3f2f7] rounded-xl px-4 py-3 focus:outline outline-[#18c5a8] duration-200"
          placeholder="john@doe.com"
        />
        {emailError ? <p className="text-xs text-red-500">{nodeOf(emailError)}</p> : nodeOf(emailError)}
      </div>
      )}

      {!isLogin && (
        <div className="flex flex-col space-y-2">
          <label className="text-gray-500 text-sm ml-1">Your Phone</label>
          <input
            name="phone"
            type="tel"
            required
            value={fields.phone}
            onChange={handleChange}
            className="bg-white lg:bg-[#f3f2f7] rounded-xl px-4 py-3 focus:outline outline-[#18c5a8] duration-200"
            placeholder="+880 1234..."
          />
          {phoneError ? <p className="text-xs text-red-500">{nodeOf(phoneError)}</p> : nodeOf(phoneError)}
        </div>
      )}

      <PasswordField login={login} passwordError={passwordError} />

      {!isLogin && (
        <ConfirmPasswordField login={login} />
      )}

      <button
        type="submit"
        disabled={isPending}
        className="py-3 mt-2 w-full bg-secondary text-white rounded-xl active:scale-95 duration-200 font-semibold cursor-pointer disabled:opacity-60 disabled:cursor-not-allowed"
      >
        {isPending ? (isLogin ? "Logging in..." : "Registering...") : isLogin ? "Login" : "Register"}
      </button>
    </form>
  );
}
